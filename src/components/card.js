export default class Card {
  constructor(props = {}) {
    this.title = props.title || '';
    this.content = props.content || '';
    this.subtitle = props.subtitle || '';
    this.className = props.className || '';
  }

  render() {
    return `
      <div class="card ${this.className}">
        ${this.title ? `
          <div class="card-header">
            <h2 class="card-title">${this.title}</h2>
            ${this.subtitle ? `<p class="card-subtitle">${this.subtitle}</p>` : ''}
          </div>
        ` : ''}
        <div class="card-body">
          ${this.content}
        </div>
      </div>
    `;
  }
}
