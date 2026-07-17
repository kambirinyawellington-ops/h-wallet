export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export function validatePhone(phone) {
  // Malawi phone: +265 or 265, followed by 9-10 digits
  const regex = /^(\+265|265)?9\d{8,9}$/;
  return regex.test(phone.replace(/\D/g, ''));
}

export function validateNationalID(id) {
  // Malawi national ID: 14 digits
  return /^\d{14}$/.test(id);
}

export function validateRequired(value) {
  return value && value.trim().length > 0;
}

export function validateAmount(amount, min = 50, max = 100000) {
  const num = parseFloat(amount);
  return !isNaN(num) && num >= min && num <= max;
}

export function validateFileSize(file, maxSizeMB = 5) {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
}

export function validateFileType(file, allowedTypes = ['image/jpeg', 'image/png']) {
  return allowedTypes.includes(file.type);
}
