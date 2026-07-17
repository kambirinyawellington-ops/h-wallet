export default class Header {
  constructor(props = {}) {
    this.title = props.title || 'H-Wallet';
    this.user = props.user || null;
    this.onLogout = props.onLogout || null;
  }

  async render() {
    return `
      <header class="header">
        <div class="container flex flex-between">
          <div class="flex flex-col">
            <h1 class="header-title">${this.title}</h1>
            ${this.user ? `<p class="header-subtitle">${this.user.phone || 'User'}</p>` : ''}
          </div>
          <div class="flex gap-md">
            ${this.user ? `
              <button class="btn btn-secondary" id="logout-btn">Logout</button>
            ` : ''}
          </div>
        </div>
      </header>
    `;
  }

  async mount() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn && this.onLogout) {
      logoutBtn.addEventListener('click', () => this.onLogout());
    }
  }
}
