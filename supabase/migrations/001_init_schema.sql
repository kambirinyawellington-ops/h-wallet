-- ============================================================================
-- H-WALLET SUPABASE INITIALIZATION
-- Phase 1: Core schema, functions, RLS policies, and storage bucket
-- ============================================================================

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- ============================================================================
-- TABLES
-- ============================================================================

-- Profiles table with KYC status tracking
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  phone text unique not null,
  full_name text,
  kyc_status text default 'unverified' 
    check (kyc_status in ('unverified', 'pending', 'verified', 'rejected')),
  id_document_url text,
  selfie_url text,
  rejected_reason text,
  is_admin boolean default false,
  verified_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Transactions table (immutable ledger for balance calculation)
create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  type text not null check (type in ('deposit', 'withdrawal')),
  amount numeric not null check (amount > 0),
  status text default 'processing' 
    check (status in ('processing', 'completed', 'failed')),
  paychangu_ref text unique,
  failure_reason text,
  metadata jsonb default '{}',
  created_at timestamptz default now(),
  completed_at timestamptz
);

-- Savings goals table for goal tracking
create table if not exists savings_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  target_amount numeric not null check (target_amount > 0),
  current_amount numeric default 0,
  description text,
  icon_name text default 'target',
  color_hex text default '#0EA5E9',
  created_at timestamptz default now(),
  target_date timestamptz
);

-- Admin logs for audit trail
create table if not exists admin_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references profiles(id),
  action text not null,
  target_user_id uuid references profiles(id),
  details jsonb default '{}',
  created_at timestamptz default now()
);

-- ============================================================================
-- INDEXES
-- ============================================================================

create index if not exists idx_transactions_user_id on transactions(user_id);
create index if not exists idx_transactions_created_at on transactions(created_at);
create index if not exists idx_transactions_status on transactions(status);
create index if not exists idx_admin_logs_admin_id on admin_logs(admin_id);
create index if not exists idx_admin_logs_created_at on admin_logs(created_at);
create index if not exists idx_savings_goals_user_id on savings_goals(user_id);
create index if not exists idx_profiles_kyc_status on profiles(kyc_status);

-- ============================================================================
-- FUNCTIONS
-- ============================================================================

-- Timestamp update trigger function
create or replace function update_timestamp()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Calculate user balance (deposits - withdrawals, completed only)
create or replace function get_user_balance(p_user_id uuid)
returns numeric as $$
  select coalesce(sum(
    case 
      when type = 'deposit' then amount 
      else -amount 
    end
  ), 0)
  from transactions
  where user_id = p_user_id and status = 'completed';
$$ language sql stable security definer;

-- Calculate withdrawable amount (20% of 30-day deposits minus withdrawals)
create or replace function get_withdrawable_amount(p_user_id uuid)
returns numeric as $$
declare
  deposits_30d numeric;
  withdrawals_30d numeric;
begin
  -- Get total deposits in last 30 days
  select coalesce(sum(amount), 0) 
  into deposits_30d
  from transactions
  where user_id = p_user_id 
    and type = 'deposit' 
    and status = 'completed'
    and created_at > now() - interval '30 days';

  -- Get total withdrawals in last 30 days
  select coalesce(sum(amount), 0) 
  into withdrawals_30d
  from transactions
  where user_id = p_user_id 
    and type = 'withdrawal' 
    and status = 'completed'
    and created_at > now() - interval '30 days';

  -- Return max(0, 20% of deposits - withdrawals already taken)
  return greatest((deposits_30d * 0.2) - withdrawals_30d, 0);
end;
$$ language plpgsql security definer;

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Auto-update profiles.updated_at on changes
drop trigger if exists profiles_updated_at on profiles;
create trigger profiles_updated_at 
before update on profiles 
for each row 
execute function update_timestamp();

-- Prevent direct updates to restricted columns
create or replace function prevent_kyc_status_update()
returns trigger as $$
begin
  -- Block updates to restricted columns (unless this is a service role operation)
  if auth.uid() is not null and auth.uid()::text != '' then
    if old.kyc_status is distinct from new.kyc_status then
      raise exception 'Cannot update kyc_status directly';
    end if;
    if old.verified_at is distinct from new.verified_at then
      raise exception 'Cannot update verified_at directly';
    end if;
    if old.rejected_reason is distinct from new.rejected_reason then
      raise exception 'Cannot update rejected_reason directly';
    end if;
    if old.is_admin is distinct from new.is_admin then
      raise exception 'Cannot update is_admin directly';
    end if;
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists profiles_restrict_columns on profiles;
create trigger profiles_restrict_columns
before update on profiles
for each row
execute function prevent_kyc_status_update();

-- ============================================================================
-- ROW-LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
alter table profiles enable row level security;
alter table transactions enable row level security;
alter table savings_goals enable row level security;
alter table admin_logs enable row level security;

-- === PROFILES POLICIES ===

-- Users can view their own profile
create policy "Users can view own profile" on profiles
  for select 
  using (auth.uid() = id);

-- Users can update safe columns on their own profile (not restricted ones)
create policy "Users can update own profile" on profiles
  for update 
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Admins can view all profiles
create policy "Admins can view all profiles" on profiles
  for select 
  using (
    auth.uid() in (
      select id from profiles where is_admin = true
    )
  );

-- === TRANSACTIONS POLICIES ===

-- Users can view their own transactions
create policy "Users can view own transactions" on transactions
  for select 
  using (auth.uid() = user_id);

-- Block direct user modifications (only Edge Functions/service role can modify)
create policy "Block direct transaction modifications" on transactions
  for all 
  using (false);

-- === SAVINGS_GOALS POLICIES ===

-- Users can view their own goals
create policy "Users can view own goals" on savings_goals
  for select 
  using (auth.uid() = user_id);

-- Users can create own goals
create policy "Users can create own goals" on savings_goals
  for insert 
  with check (auth.uid() = user_id);

-- Users can update own goals
create policy "Users can update own goals" on savings_goals
  for update 
  using (auth.uid() = user_id);

-- Users can delete own goals
create policy "Users can delete own goals" on savings_goals
  for delete 
  using (auth.uid() = user_id);

-- === ADMIN_LOGS POLICIES ===

-- Admins can view audit logs
create policy "Admins can view audit logs" on admin_logs
  for select 
  using (
    auth.uid() in (
      select id from profiles where is_admin = true
    )
  );

-- ============================================================================
-- STORAGE BUCKET: kyc-documents (Private)
-- ============================================================================

-- Create bucket (if not exists - handled via Supabase dashboard UI preferably)
-- insert into storage.buckets (id, name, public) 
-- values ('kyc-documents', 'kyc-documents', false)
-- on conflict (id) do nothing;

-- Users can upload their own KYC documents
create policy "Users can upload own KYC documents" on storage.objects
  for insert 
  with check (
    bucket_id = 'kyc-documents' 
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Admins and service role can read KYC documents
create policy "Admins can read KYC documents" on storage.objects
  for select 
  using (
    bucket_id = 'kyc-documents' 
    and (
      auth.uid() in (
        select id from profiles where is_admin = true
      ) 
      or auth.jwt() ->> 'role' = 'service_role'
    )
  );

-- ============================================================================
-- COMMENTS (Documentation)
-- ============================================================================

comment on table profiles is 'User profiles with KYC verification status. kyc_status can only be updated by Edge Functions with service role.';
comment on table transactions is 'Immutable transaction ledger. Balance is derived by summing deposits-withdrawals where status=completed. Never update directly.';
comment on table savings_goals is 'User-defined savings goals with target amounts and progress tracking.';
comment on table admin_logs is 'Audit trail of all admin actions (KYC approvals/rejections, manual retries).';

comment on function get_user_balance is 'Returns total balance: sum of completed deposits minus completed withdrawals.';
comment on function get_withdrawable_amount is 'Returns max amount user can withdraw: 20% of 30-day deposits minus 30-day withdrawals.';
