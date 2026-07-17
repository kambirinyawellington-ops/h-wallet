import LoginPage from './pages/auth/login.js';
import SignupPage from './pages/auth/signup.js';
import DashboardPage from './pages/dashboard/index.js';
import KYCPage from './pages/kyc/submit.js';

const routes = [
  { path: '/auth/login', component: LoginPage },
  { path: '/auth/signup', component: SignupPage },
  { path: '/dashboard', component: DashboardPage },
  { path: '/kyc/submit', component: KYCPage },
];

class Router {
  constructor() {
    this.routes = routes;
    this.currentRoute = null;
    this.appElement = document.getElementById('app');
  }

  getRoute(path) {
    return this.routes.find(r => r.path === path);
  }

  async navigate(path) {
    const route = this.getRoute(path);
    
    if (!route) {
      console.warn(`Route not found: ${path}`);
      return;
    }

    this.currentRoute = route;
    
    // Clear app container
    this.appElement.innerHTML = '';
    
    // Render component
    const component = new route.component();
    const html = await component.render();
    this.appElement.innerHTML = html;
    
    // Mount component lifecycle
    if (component.mount) {
      await component.mount();
    }
  }
}

export function initRouter() {
  return new Router();
}
