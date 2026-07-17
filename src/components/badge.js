export default class Badge {
  constructor(props = {}) {
    this.text = props.text || '';
    this.type = props.type || 'primary';
    this.icon = props.icon || null;
  }

  getColorClass(status) {
    const colors = {
      'unverified': 'warning',
      'pending': 'info',
      'verified': 'success',
      'rejected': 'danger',
    };
    return colors[status] || this.type;
  }

  render() {
    const colorClass = this.getColorClass(this.text);
    return `
      <span class="badge badge-${colorClass}">
        ${this.icon ? `<span>${this.icon}</span>` : ''}
        ${this.text}
      </span>
    `;
  }
}
