import { initRouter } from './router.js';
import { checkSession, onAuthStateChange } from './auth.js';
import './styles/global.css';

let appElement = null;

// Initialize app
async function initApp() {
  appElement = document.getElementById('app');
  
  if (!appElement) {
    console.error('App container not found');
    return;
  }

  // Check for existing session
  const session = await checkSession();
  
  // Initialize router
  const router = initRouter();
  
  // Render initial route
  await router.navigate(session ? '/dashboard' : '/auth/login');
  
  // Listen for auth state changes
  onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN') {
      router.navigate('/dashboard');
    } else if (event === 'SIGNED_OUT') {
      router.navigate('/auth/login');
    }
  });
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

export { appElement };
