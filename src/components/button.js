export default class Button {
  constructor(props = {}) {
    this.text = props.text || 'Button';
    this.type = props.type || 'primary';
    this.size = props.size || 'md';
    this.disabled = props.disabled || false;
    this.onClick = props.onClick || null;
    this.loading = props.loading || false;
    this.className = props.className || '';
    this.id = props.id || '';
  }

  render() {
    const classes = [
      'btn',
      `btn-${this.type}`,
      `btn-${this.size}`,
      this.loading ? 'btn-loading' : '',
      this.className,
    ].filter(Boolean).join(' ');

    return `
      <button 
        class="${classes}"
        ${this.disabled ? 'disabled' : ''}
        ${this.id ? `id="${this.id}"` : ''}
      >
        ${this.loading ? '<div class="spinner spinner-sm"></div>' : ''}
        ${this.text}
      </button>
    `;
  }

  mount(element) {
    const btn = element.querySelector('button');
    if (btn && this.onClick) {
      btn.addEventListener('click', this.onClick);
    }
  }
}
