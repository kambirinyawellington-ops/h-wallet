import supabase from './db.js';

let currentSession = null;
let authListeners = [];

export async function checkSession() {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    currentSession = session;
    return session;
  } catch (error) {
    console.error('Session check error:', error);
    return null;
  }
}

export async function signUp(phone) {
  try {
    const { data, error } = await supabase.auth.signInWithOtp({
      phone,
      options: { shouldCreateUser: true },
    });
    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function verifyOtp(phone, token) {
  try {
    const { data, error } = await supabase.auth.verifyOtp({
      phone,
      token,
      type: 'sms',
    });
    if (error) throw error;

    // Create profile if not exists
    if (data.user) {
      const { error: profileError } = await supabase.from('profiles').upsert(
        {
          id: data.user.id,
          phone,
          created_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );
      if (profileError) console.error('Profile creation error:', profileError);
    }

    currentSession = data.session;
    notifyListeners('SIGNED_IN', data.session);
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function logOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    currentSession = null;
    notifyListeners('SIGNED_OUT', null);
    return { error: null };
  } catch (error) {
    return { error };
  }
}

export function getCurrentSession() {
  return currentSession;
}

export function onAuthStateChange(callback) {
  authListeners.push(callback);
  return supabase.auth.onAuthStateChange((event, session) => {
    currentSession = session;
    callback(event, session);
  });
}

function notifyListeners(event, session) {
  authListeners.forEach(listener => listener(event, session));
}
