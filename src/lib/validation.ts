export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Валидация имени пользователя
 * - Не пустое
 * - Длина 3-20 символов
 * - Только буквы, цифры, _, -
 */
export function validateUsername(username: string): ValidationResult {
  if (!username || username.trim() === '') {
    return { isValid: false, error: 'Имя пользователя обязательно' };
  }

  if (username.length < 3 || username.length > 20) {
    return { isValid: false, error: 'Имя должно быть от 3 до 20 символов' };
  }

  const usernameRegex = /^[a-zA-Z0-9_-]+$/;
  if (!usernameRegex.test(username)) {
    return { isValid: false, error: 'Только буквы, цифры, _ и -' };
  }

  return { isValid: true };
}

/**
 * Валидация пароля
 * - Не пустой
 * - Минимум 8 символов
 * - Содержит буквы и цифры
 */
export function validatePassword(password: string): ValidationResult {
  if (!password || password.trim() === '') {
    return { isValid: false, error: 'Пароль обязателен' };
  }

  if (password.length < 8) {
    return { isValid: false, error: 'Пароль должен содержать минимум 8 символов' };
  }

  const hasLetters = /[a-zA-Z]/.test(password);
  const hasNumbers = /\d/.test(password);

  if (!hasLetters || !hasNumbers) {
    return { isValid: false, error: 'Пароль должен содержать буквы и цифры' };
  }

  return { isValid: true };
}

/**
 * Валидация совпадения паролей
 */
export function validatePasswordMatch(
  password: string,
  confirmPassword: string
): ValidationResult {
  if (password !== confirmPassword) {
    return { isValid: false, error: 'Пароли не совпадают' };
  }

  return { isValid: true };
}

/**
 * Валидация email
 * - Не пустой
 * - Корректный формат email
 */
export function validateEmail(email: string): ValidationResult {
  if (!email || email.trim() === '') {
    return { isValid: false, error: 'Email обязателен' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Введите корректный email' };
  }

  return { isValid: true };
}

/**
 * Универсальная проверка на пустоту
 */
export function validateRequiredField(
  value: string,
  fieldName: string
): ValidationResult {
  if (!value || value.trim() === '') {
    return { isValid: false, error: `${fieldName} обязательно` };
  }

  return { isValid: true };
}
