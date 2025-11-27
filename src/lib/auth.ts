/**
 * Работа с cookie для хранения sessionId
 */

const SESSION_COOKIE_NAME = 'sessionId';

/**
 * Установка cookie с sessionId
 */
export function setAuthCookie(sessionId: string): void {
  if (typeof document !== 'undefined') {
    document.cookie = `${SESSION_COOKIE_NAME}=${sessionId}; path=/; max-age=86400`; // 24 часа
  }
}

/**
 * Получение sessionId из cookie
 */
export function getAuthCookie(): string | null {
  if (typeof document === 'undefined') {
    return null;
  }

  const cookies = document.cookie.split(';');

  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === SESSION_COOKIE_NAME) {
      return value;
    }
  }

  return null;
}

/**
 * Удаление cookie с sessionId
 */
export function removeAuthCookie(): void {
  if (typeof document !== 'undefined') {
    document.cookie = `${SESSION_COOKIE_NAME}=; path=/; max-age=0`;
  }
}

/**
 * Проверка авторизации через API
 */
export async function isAuthenticated(): Promise<boolean> {
  const sessionId = getAuthCookie();

  if (!sessionId) {
    return false;
  }

  try {
    const response = await fetch('/api/auth/me', {
      headers: {
        'Authorization': `Bearer ${sessionId}`,
      },
    });

    return response.ok;
  } catch (error) {
    return false;
  }
}
