export default class Modal {
  constructor(props = {}) {
    this.title = props.title || '';
    this.content = props.content || '';
    this.buttons = props.buttons || [];
    this.onClose = props.onClose || null;
    this.isOpen = false;
  }

  render() {
    if (!this.isOpen) return '';

    return `
      <div class="modal-overlay" id="modal-overlay">
        <div class="modal">
          <div class="modal-header">
            <h2 class="modal-title">${this.title}</h2>
            <button class="modal-close" id="modal-close-btn">×</button>
          </div>
          <div class="modal-body">
            ${this.content}
          </div>
          ${this.buttons.length > 0 ? `
            <div class="modal-footer">
              ${this.buttons.map((btn, idx) => `
                <button class="btn btn-${btn.type || 'secondary'}" id="modal-btn-${idx}">
                  ${btn.text}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  open() {
    this.isOpen = true;
    document.body.innerHTML = this.render() + document.body.innerHTML;
    this.mount();
  }

  close() {
    this.isOpen = false;
    const overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.remove();
    if (this.onClose) this.onClose();
  }

  mount() {
    const closeBtn = document.getElementById('modal-close-btn');
    const overlay = document.getElementById('modal-overlay');

    if (closeBtn) closeBtn.addEventListener('click', () => this.close());
    if (overlay) overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.close();
    });

    this.buttons.forEach((btn, idx) => {
      const btnElement = document.getElementById(`modal-btn-${idx}`);
      if (btnElement && btn.onClick) {
        btnElement.addEventListener('click', btn.onClick);
      }
    });
  }
}
