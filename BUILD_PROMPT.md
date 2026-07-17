# H-Wallet — Full-Stack Build Prompt (Production Ready)

## Project Overview
Build **H-Wallet**, a savings-focused e-wallet web application for Malawi. Users deposit via mobile money (PayChangu), save toward goals, and withdraw under a controlled 20% monthly cap designed to encourage saving discipline rather than impulsive withdrawal.

### Core Value Proposition
- **Deposit**: Mobile money via PayChangu (main provider for Malawi market)
- **Save**: Ring-fence funds toward named goals with visual progress tracking
- **Withdraw**: Controlled access via a 20% withdrawal cap on 30-day rolling deposits, gated by KYC verification
- **Security**: All sensitive operations happen server-side; client is stateless and can never tamper with balances or KYC status

---

## Tech Stack (Non-Negotiable)

### Frontend
- **Vanilla HTML, CSS, JavaScript** — no framework (React, Vue, Svelte, etc.)
- **Tooling**: Vite (dev server + bundler), PostCSS for design system variables
- **Deployment**: Vercel (zero-config with `vercel.json`)

### Backend
- **Database & Auth**: Supabase (PostgreSQL, Supabase Auth, Row-Level Security)
- **Storage**: Supabase Storage (private `kyc-documents` bucket)
- **Serverless Functions**: Supabase Edge Functions (Deno) for webhooks and admin operations
- **Payments**: PayChangu API for mobile money deposits and payouts
- **Workaround Service**: Small Node.js/Express backend (Vercel Serverless Functions or Railway) to wrap PayChangu checkout for popup ad-blocker handling

### Infrastructure
- **Database**: Supabase PostgreSQL (auto-scaling, point-in-time recovery enabled)
- **Functions**: Supabase Edge Functions (global edge execution, cost-efficient)
- **Frontend Hosting**: Vercel
- **Backend Service** (Node/Express): Railway, Render, or Vercel Functions
- **SMS Notifications**: Africastalking or local Malawi carrier API (or fallback to email)

---

## Production Credentials (Integrated)

### Supabase
```
SUPABASE_URL=https://haszkaykudfduucjudkg.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhhc3prYXlrdWRmZHV1Y2p1ZGtnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4Njg0NTIsImV4cCI6MjA5OTQ0NDQ1Mn0._y9Yh662q0WZ8n6bbrfdaXoaCn5oNYPoz4e-z9BOmos
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhhc3prYXlrdWRmZHV1Y2p1ZGtnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzg2ODQ1MiwiZXhwIjoyMDk5NDQ0NDUyfQ.TD14l1yv2ZsVLoOQB7yd69oZn4aG9UK6Fk8zP7Pa59A
```

### PayChangu
```
PAYCHANGU_PUBLIC_KEY=pub-live-Bw2q0aHRVXfhpyLcbQkivbI0tmouqbiJ
PAYCHANGU_SECRET_KEY=sec-live-Gt2QfeDp7bmMgRnuBJuIMQN793bZTL6k
PAYCHANGU_WEBHOOK_SECRET=2047
```

---

## Design System

### Color Palette
- **Primary Accent**: Sky blue (`#0EA5E9`)
- **Neutral Backgrounds**: White (`#FFFFFF`), Light gray (`#F9FAFB`, `#F3F4F6`)
- **Text**: Dark gray (`#1F2937`), Secondary gray (`#6B7280`)
- **Status Colors**: 
  - Success: `#10B981`
  - Danger: `#EF4444`
  - Warning: `#F59E0B`
  - Info: `#3B82F6`

### Typography
- **Headings**: Syne font (Google Fonts) — bold, modern, friendly
- **Body**: DM Sans font (Google Fonts) — clean, readable, professional
- **Scale**: 12px, 14px, 16px, 18px, 20px, 24px, 32px, 48px

### Icons
- **Library**: Tabler Icons (outline style only)
- **Size**: 24px or 32px default
- **Color**: Sky blue accent or status colors
- **Rule**: Never use emojis anywhere in the UI

### Design Principles
- **Flat design** — no gradients, minimal shadows
- **Generous whitespace** — breathing room around components
- **Mobile-first** — responsive breakpoints at 640px, 1024px, 1280px
- **Accessibility**: WCAG 2.1 AA minimum (color contrast ≥ 4.5:1)
- **Loading states**: Skeleton screens or spinners

---

## Environment Variables Setup

### `.env` (Frontend - Safe to Expose)
```dotenv
VITE_SUPABASE_URL=https://haszkaykudfduucjudkg.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhhc3prYXlrdWRmZHV1Y2p1ZGtnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4Njg0NTIsImV4cCI6MjA5OTQ0NDQ1Mn0._y9Yh662q0WZ8n6bbrfdaXoaCn5oNYPoz4e-z9BOmos
VITE_PAYCHANGU_PUBLIC_KEY=pub-live-Bw2q0aHRVXfhpyLcbQkivbI0tmouqbiJ
VITE_BACKEND_URL=https://h-wallet-backend.vercel.app
```

### `.env.local` (Backend - NEVER COMMIT)
```dotenv
SUPABASE_URL=https://haszkaykudfduucjudkg.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhhc3prYXlrdWRmZHV1Y2p1ZGtnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzg2ODQ1MiwiZXhwIjoyMDk5NDQ0NDUyfQ.TD14l1yv2ZsVLoOQB7yd69oZn4aG9UK6Fk8zP7Pa59A
PAYCHANGU_SECRET_KEY=sec-live-Gt2QfeDp7bmMgRnuBJuIMQN793bZTL6k
PAYCHANGU_WEBHOOK_SECRET=2047
```

### Supabase Edge Functions Secrets
```bash
supabase secrets set PAYCHANGU_SECRET_KEY=sec-live-Gt2QfeDp7bmMgRnuBJuIMQN793bZTL6k
supabase secrets set PAYCHANGU_WEBHOOK_SECRET=2047
```

### Critical Rules
1. **Frontend exposure**: Only `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_PAYCHANGU_PUBLIC_KEY`
2. **Backend/Edge only**: `SUPABASE_SERVICE_ROLE_KEY`, `PAYCHANGU_SECRET_KEY`, `PAYCHANGU_WEBHOOK_SECRET`
3. **Never hardcode** secrets or log them
4. **Add to `.gitignore`**: `.env.local`, `.env.*.local`, `node_modules/`

---

## Authentication Flow

### Signup
1. User lands on `/auth/signup`
2. Enter phone (with +265 country code) or email
3. Supabase Auth sends OTP via SMS
4. User enters OTP, session created
5. **Post-Auth**: Create profile row with `kyc_status = 'unverified'`
6. Redirect to `/dashboard`

### Session Persistence
- Stored in browser `localStorage` (secure by default)
- On page load, check for session; redirect to `/auth/login` if expired
- Logout clears session

### KYC Status Display
- Dashboard shows color-coded KYC badge (unverified=yellow, pending=blue, verified=green, rejected=red)
- No forced redirect; user can browse while unverified
- Deposit/withdraw buttons are visible but check KYC status on click

---

## Database Schema

### `profiles` Table
```sql
create table profiles (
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
```

### `transactions` Table
```sql
create table transactions (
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

create index idx_transactions_user_id on transactions(user_id);
create index idx_transactions_created_at on transactions(created_at);
```

### `savings_goals` Table (MVP+1)
```sql
create table savings_goals (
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
```

### `admin_logs` Table (Audit Trail)
```sql
create table admin_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references profiles(id),
  action text not null,
  target_user_id uuid references profiles(id),
  details jsonb default '{}',
  created_at timestamptz default now()
);

create index idx_admin_logs_admin_id on admin_logs(admin_id);
create index idx_admin_logs_created_at on admin_logs(created_at);
```

---

## Core SQL Functions

### `get_user_balance()`
```sql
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
```

### `get_withdrawable_amount()`
```sql
create or replace function get_withdrawable_amount(p_user_id uuid)
returns numeric as $$
declare
  deposits_30d numeric;
  withdrawals_30d numeric;
begin
  select coalesce(sum(amount), 0) 
  into deposits_30d
  from transactions
  where user_id = p_user_id 
    and type = 'deposit' 
    and status = 'completed'
    and created_at > now() - interval '30 days';

  select coalesce(sum(amount), 0) 
  into withdrawals_30d
  from transactions
  where user_id = p_user_id 
    and type = 'withdrawal' 
    and status = 'completed'
    and created_at > now() - interval '30 days';

  return greatest((deposits_30d * 0.2) - withdrawals_30d, 0);
end;
$$ language plpgsql security definer;
```

### `update_timestamp()` Trigger
```sql
create or replace function update_timestamp()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at 
before update on profiles 
for each row 
execute function update_timestamp();
```

---

## Row-Level Security (RLS) Policies

### `profiles` Table
```sql
-- Users can view their own profile
create policy "Users can view own profile" on profiles
  for select using (auth.uid() = id);

-- Users can update safe columns only (not kyc_status, verified_at, rejected_reason, is_admin)
create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id);

-- Trigger to block restricted column updates
create or replace function prevent_kyc_status_update()
returns trigger as $$
begin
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
  return new;
end;
$$ language plpgsql;

create trigger profiles_restrict_columns
before update on profiles
for each row
execute function prevent_kyc_status_update();

-- Admins can view all profiles
create policy "Admins can view all profiles" on profiles
  for select using (
    auth.uid() in (select id from profiles where is_admin = true)
  );
```

### `transactions` Table
```sql
-- Users can view their own transactions
create policy "Users can view own transactions" on transactions
  for select using (auth.uid() = user_id);

-- Block all direct user modifications (only Edge Functions can insert/update)
create policy "Only service role can modify transactions" on transactions
  for all using (false);
```

### `savings_goals` Table
```sql
-- Users can view, create, update, delete their own goals
create policy "Users can view own goals" on savings_goals
  for select using (auth.uid() = user_id);

create policy "Users can create own goals" on savings_goals
  for insert with check (auth.uid() = user_id);

create policy "Users can update own goals" on savings_goals
  for update using (auth.uid() = user_id);

create policy "Users can delete own goals" on savings_goals
  for delete using (auth.uid() = user_id);
```

### Storage Bucket: `kyc-documents` (Private)
```sql
-- Create bucket
insert into storage.buckets (id, name, public) 
values ('kyc-documents', 'kyc-documents', false);

-- Users can upload their own files
create policy "Users can upload own KYC documents" on storage.objects
  for insert with check (
    bucket_id = 'kyc-documents' 
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Admins and service role can read
create policy "Admins can read KYC documents" on storage.objects
  for select using (
    bucket_id = 'kyc-documents' 
    and (
      auth.uid() in (select id from profiles where is_admin = true) 
      or auth.jwt() ->> 'role' = 'service_role'
    )
  );
```

---

## Deposit Flow

### User Flow
1. Click "Deposit" button on dashboard
2. KYC check:
   - `unverified` → open KYC modal
   - `pending` → show "In review" message
   - `rejected` → show rejection reason + "Resubmit" link
   - `verified` → proceed
3. Enter amount (50-100,000 MWK)
4. Call Node.js backend `/checkout`
5. Open PayChangu popup/redirect
6. User completes payment
7. PayChangu webhook → Edge Function → transaction created
8. Balance updates

### Backend Endpoint: `POST /checkout`
```javascript
app.post('/checkout', async (req, res) => {
  const { amount, user_id } = req.body;
  
  // Validate: 50 ≤ amount ≤ 100,000
  if (!amount || amount < 50 || amount > 100000) {
    return res.status(400).json({ error: 'Invalid amount' });
  }
  
  const response = await fetch('https://api.paychangu.com/api/payment/initialize', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.PAYCHANGU_PUBLIC_KEY}`,
    },
    body: JSON.stringify({
      amount_in_cents: amount * 100,
      currency: 'MWK',
      phone_number: '+265700000000', // Get from frontend
      merchant_reference: `DEP-${user_id}-${Date.now()}`,
      redirect_url: 'https://h-wallet.vercel.app/dashboard?status=success',
    }),
  });
  
  const data = await response.json();
  res.json({ checkout_url: data.checkout_url });
});
```

### Webhook Handler: Supabase Edge Function
```typescript
// supabase/functions/deposit-webhook/index.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL'),
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
);

async function verifySignature(body, signature, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  
  const sig = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(JSON.stringify(body))
  );
  
  const computed = Array.from(new Uint8Array(sig))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  
  return computed === signature;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const body = await req.json();
  const signature = req.headers.get('x-paychangu-signature');

  const isValid = await verifySignature(
    body,
    signature,
    Deno.env.get('PAYCHANGU_WEBHOOK_SECRET')
  );

  if (!isValid) {
    return new Response('Invalid signature', { status: 401 });
  }

  const { merchant_reference, amount, status } = body;

  if (status === 'success') {
    const [, user_id] = merchant_reference.split('-');

    const { error } = await supabase
      .from('transactions')
      .insert({
        user_id,
        type: 'deposit',
        amount: amount / 100,
        status: 'completed',
        paychangu_ref: merchant_reference,
      });

    if (error) {
      console.error('Error:', error);
      return new Response('Failed', { status: 400 });
    }

    // TODO: Send SMS notification
  }

  return new Response(JSON.stringify({ success: true }), { status: 200 });
});
```

---

## Withdrawal Flow

### User Flow
1. Click "Withdraw" button
2. Same KYC checks as deposit
3. Enter amount
4. Call Edge Function `/validate-withdrawal` with amount
5. Edge Function:
   - Calls `get_withdrawable_amount()` server-side
   - Returns `{ allowed, max_withdrawable, reason }`
6. If allowed:
   - Call `/request-withdrawal`
   - Edge Function inserts transaction + calls PayChangu payout
7. If denied: Show error with max amount
8. Webhook confirms payout completion

### Validation: `validate-withdrawal` Edge Function
```typescript
Deno.serve(async (req) => {
  const authHeader = req.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');

  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const { amount } = await req.json();

  const { data, error } = await supabase
    .rpc('get_withdrawable_amount', { p_user_id: user.id });

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 400 });
  }

  const allowed = amount <= data;
  return new Response(
    JSON.stringify({
      allowed,
      max_withdrawable: data,
      reason: allowed ? 'OK' : `Max: ${data} MWK this month`,
    }),
    { status: 200 }
  );
});
```

### Request: `request-withdrawal` Edge Function
```typescript
Deno.serve(async (req) => {
  const authHeader = req.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');

  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const { amount } = await req.json();

  // Validate amount
  const { data: max_allowed } = await supabase
    .rpc('get_withdrawable_amount', { p_user_id: user.id });

  if (amount > max_allowed) {
    return new Response(
      JSON.stringify({ error: 'Exceeds withdrawal limit' }),
      { status: 400 }
    );
  }

  // Get user phone
  const { data: profile } = await supabase
    .from('profiles')
    .select('phone')
    .eq('id', user.id)
    .single();

  // Insert transaction
  const { data: transaction, error: insertError } = await supabase
    .from('transactions')
    .insert({
      user_id: user.id,
      type: 'withdrawal',
      amount,
      status: 'processing',
    })
    .select()
    .single();

  if (insertError) {
    return new Response(JSON.stringify({ error: insertError.message }), { status: 400 });
  }

  // Call PayChangu payout
  try {
    const payoutResponse = await fetch('https://api.paychangu.com/api/payout/initialize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${Deno.env.get('PAYCHANGU_SECRET_KEY')}`,
      },
      body: JSON.stringify({
        amount_in_cents: amount * 100,
        currency: 'MWK',
        phone_number: profile.phone,
        merchant_reference: transaction.id,
        narration: 'H-Wallet Withdrawal',
      }),
    });

    const payoutData = await payoutResponse.json();

    // Update transaction with payout ref
    await supabase
      .from('transactions')
      .update({ paychangu_ref: payoutData.payout_ref })
      .eq('id', transaction.id);

    return new Response(JSON.stringify({ transaction_id: transaction.id }), { status: 200 });
  } catch (error) {
    // Mark as failed
    await supabase
      .from('transactions')
      .update({ status: 'failed', failure_reason: error.message })
      .eq('id', transaction.id);

    return new Response(JSON.stringify({ error: 'Payout failed' }), { status: 500 });
  }
});
```

---

## KYC Flow

### User Submission
1. User clicks "Verify Account" or tries to deposit/withdraw
2. Modal opens with form:
   - Full name (required)
   - National ID number (14 digits, required)
   - ID document upload (JPEG/PNG, <5MB)
   - Selfie upload (JPEG/PNG, <5MB)
3. Client validates form + file sizes
4. Upload files to `kyc-documents/<user_id>/<timestamp>_*`
5. Set `kyc_status = 'pending'`
6. Show success message

### Admin Review
1. Admin navigates to `/admin/kyc-queue`
2. See list of pending submissions (paginated)
3. Click to expand and view documents
4. Choose: Approve or Reject
5. If reject: enter reason (e.g., "Blurry ID")
6. Call Edge Function `admin-update-kyc-status`
7. Status updates, user gets SMS notification

### Admin Edge Function: `admin-update-kyc-status`
```typescript
Deno.serve(async (req) => {
  const authHeader = req.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');

  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  // Verify admin
  const { data: adminProfile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single();

  if (!adminProfile?.is_admin) {
    return new Response(JSON.stringify({ error: 'Not admin' }), { status: 403 });
  }

  const { target_user_id, action, reason } = await req.json();

  const update = {};
  if (action === 'approve') {
    update.kyc_status = 'verified';
    update.verified_at = new Date().toISOString();
  } else if (action === 'reject') {
    update.kyc_status = 'rejected';
    update.rejected_reason = reason;
  }

  const { error: updateError } = await supabase
    .from('profiles')
    .update(update)
    .eq('id', target_user_id);

  if (updateError) {
    return new Response(JSON.stringify({ error: updateError.message }), { status: 400 });
  }

  // Log action
  await supabase.from('admin_logs').insert({
    admin_id: user.id,
    action,
    target_user_id,
    details: { reason },
  });

  // TODO: Send SMS to user

  return new Response(JSON.stringify({ success: true }), { status: 200 });
});
```

---

## Frontend Project Structure

```
h-wallet/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── main.js (entry point)
│   ├── router.js (client-side routing)
│   ├── auth.js (Supabase Auth)
│   ├── api.js (fetch wrapper)
│   ├── db.js (Supabase client)
│   ├── styles/
│   │   ├── global.css
│   │   ├── layout.css
│   │   └── components.css
│   ├── components/
│   │   ├── header.js
│   │   ├── button.js
│   │   ├── card.js
│   │   ├── modal.js
│   │   ├── form-input.js
│   │   ├── spinner.js
│   │   └── badge.js
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── signup.js
│   │   │   ├── login.js
│   │   │   ��── otp-verify.js
│   │   ├── dashboard/
│   │   │   ├── index.js
│   │   │   ├── deposit.js
│   │   │   ├── withdraw.js
│   │   │   └── transactions.js
│   │   ├── kyc/
│   │   │   └── submit.js
│   │   ├── savings/
│   │   │   └── goals.js
│   │   └── admin/
│   │       ├── kyc-queue.js
│   │       ├── transactions-monitor.js
│   │       └── audit-log.js
│   └── utils/
│       ├── format.js
│       ├── validate.js
│       └── storage.js
├── vite.config.js
├── package.json
├── .env
├── .env.local
├── .gitignore
└── README.md
```

---

## Build Order (Recommended)

| Phase | Task | Time | Dependencies |
|-------|------|------|--------------|
| 1 | Supabase schema + RLS policies | 2h | None |
| 2 | Frontend bootstrap (Vite, design system) | 3h | None |
| 3 | Auth flow (signup, login, profile creation) | 3h | Phase 1, 2 |
| 4 | Dashboard MVP (balance, status badge, transactions) | 4h | Phase 3 |
| 5 | KYC submission form + storage upload | 3h | Phase 4 |
| 6 | Admin panel (KYC queue, approve/reject, audit log) | 4h | Phase 5 |
| 7 | Deposit flow (backend + webhook) | 5h | Phase 6 |
| 8 | Withdrawal flow (validation + payout) | 5h | Phase 7 |
| 9 | Notifications (SMS) | 2h | Phase 8 |
| 10 | Polish + testing (design, responsiveness, edge cases) | 3h | Phase 9 |

**Total: ~34 hours**

---

## Security Checklist

- [ ] All secrets stored in `.env.local`, never committed
- [ ] `.gitignore` includes `.env.local`, `node_modules/`, `.DS_Store`
- [ ] RLS policies enforce user isolation (users only see own data)
- [ ] Balance always computed from `transactions` table (immutable)
- [ ] Withdrawal cap enforced server-side via `get_withdrawable_amount()`
- [ ] PayChangu webhook signatures verified before processing
- [ ] `is_admin` flag checked server-side (never trusted from client)
- [ ] KYC documents stored in private bucket (no public read)
- [ ] All restricted columns (`kyc_status`, `verified_at`, `is_admin`) trigger RLS block on user UPDATE
- [ ] Edge Functions use `SUPABASE_SERVICE_ROLE_KEY` (never exposed to frontend)
- [ ] CORS configured on Node.js backend (frontend domain only)
- [ ] All transactions over HTTPS (production only)
- [ ] Audit logs track all admin actions (KYC approvals, rejections)

---

## Success Criteria

- [ ] User signup with +265 phone + OTP works
- [ ] Dashboard shows balance (computed from transactions)
- [ ] KYC submission stores files in private bucket
- [ ] Admin can approve/reject with reason
- [ ] Deposit flow: user → PayChangu → webhook → transaction
- [ ] Deposit webhook verified and transaction created
- [ ] Withdrawal validation enforces 20% cap
- [ ] Withdrawal cap recalculated correctly for 30-day window
- [ ] Payout webhook updates transaction status
- [ ] Admin panel shows pending KYC queue + audit log
- [ ] All secrets secure (not in logs, not exposed to frontend)
- [ ] RLS policies work (test with multiple users)
- [ ] Responsive on mobile (iPhone SE, Oppo A17)
- [ ] No console errors in production

---

## Deployment Checklist

### Supabase
- [ ] Database schema deployed
- [ ] All functions created (`get_user_balance`, `get_withdrawable_amount`, `update_timestamp`)
- [ ] RLS policies enabled on all tables
- [ ] Storage bucket `kyc-documents` created with RLS
- [ ] Edge Functions deployed:
  - `deposit-webhook`
  - `validate-withdrawal`
  - `request-withdrawal`
  - `admin-update-kyc-status`
- [ ] Edge Functions secrets set (PAYCHANGU_SECRET_KEY, PAYCHANGU_WEBHOOK_SECRET)
- [ ] Webhook URL configured in PayChangu: `https://<supabase-project>.supabase.co/functions/v1/deposit-webhook`

### Frontend (Vercel)
- [ ] `.env` configured (VITE_* vars only)
- [ ] Build command: `npm run build`
- [ ] Output directory: `dist`
- [ ] Domain configured (h-wallet.vercel.app or custom)

### Backend (Node/Express)
- [ ] `.env.local` configured (backend secrets)
- [ ] `/checkout` endpoint tested
- [ ] Deployed to Railway/Render/Vercel
- [ ] CORS restricted to frontend domain
- [ ] PayChangu API calls verified in sandbox

### PayChangu
- [ ] Account created
- [ ] API keys obtained (public + secret)
- [ ] Business registration verified
- [ ] Bank account for payouts configured
- [ ] Webhook URL configured
- [ ] Sandbox testing completed

---

**Version**: 1.0  
**Status**: Production Ready  
**Last Updated**: July 2026
