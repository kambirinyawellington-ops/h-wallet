import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  return { data, error };
}

export async function updateProfile(userId, updates) {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();
  return { data, error };
}

export async function getBalance(userId) {
  const { data, error } = await supabase
    .rpc('get_user_balance', { p_user_id: userId });
  return { data, error };
}

export async function getWithdrawableAmount(userId) {
  const { data, error } = await supabase
    .rpc('get_withdrawable_amount', { p_user_id: userId });
  return { data, error };
}

export async function getTransactions(userId, limit = 20) {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  return { data, error };
}

export async function getSavingsGoals(userId) {
  const { data, error } = await supabase
    .from('savings_goals')
    .select('*')
    .eq('user_id', userId);
  return { data, error };
}

export async function createSavingsGoal(userId, goal) {
  const { data, error } = await supabase
    .from('savings_goals')
    .insert([
      {
        user_id: userId,
        ...goal,
      },
    ])
    .select()
    .single();
  return { data, error };
}

export async function uploadKYCDocument(userId, file, type) {
  const fileName = `${userId}/${Date.now()}_${type}.${file.name.split('.').pop()}`;
  const { data, error } = await supabase.storage
    .from('kyc-documents')
    .upload(fileName, file);
  return { data, error };
}

export async function getPublicUrl(bucket, path) {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

export default supabase;
