export default class Spinner {
  constructor(props = {}) {
    this.size = props.size || 'md';
    this.message = props.message || '';
  }

  render() {
    const sizeClass = this.size === 'sm' ? 'spinner-sm' : '';
    return `
      <div class="flex flex-col flex-center gap-lg p-lg">
        <div class="spinner ${sizeClass}"></div>
        ${this.message ? `<p>${this.message}</p>` : ''}
      </div>
    `;
  }
}
