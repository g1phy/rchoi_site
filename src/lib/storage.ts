import { User } from '@/types/user';
import { Session } from '@/types/auth';
import { generateUUID } from './utils';

// In-memory хранилище
const users: User[] = [];
const sessions: Session[] = [];

/**
 * Создание нового пользователя
 */
export function createUser(username: string, email: string, password: string): User {
  const user: User = {
    id: generateUUID(),
    username,
    email,
    password, // В реальном приложении нужно хэшировать
    createdAt: new Date(),
  };

  users.push(user);
  return user;
}

/**
 * Поиск пользователя по имени
 */
export function findUserByUsername(username: string): User | undefined {
  return users.find((user) => user.username === username);
}

/**
 * Поиск пользователя по email
 */
export function findUserByEmail(email: string): User | undefined {
  return users.find((user) => user.email === email);
}

/**
 * Поиск пользователя по ID
 */
export function findUserById(id: string): User | undefined {
  return users.find((user) => user.id === id);
}

/**
 * Создание новой сессии
 */
export function createSession(userId: string): Session {
  const session: Session = {
    sessionId: generateUUID(),
    userId,
    createdAt: new Date(),
  };

  sessions.push(session);
  return session;
}

/**
 * Поиск сессии по ID
 */
export function findSession(sessionId: string): Session | undefined {
  return sessions.find((session) => session.sessionId === sessionId);
}

/**
 * Удаление сессии
 */
export function deleteSession(sessionId: string): void {
  const index = sessions.findIndex((session) => session.sessionId === sessionId);
  if (index !== -1) {
    sessions.splice(index, 1);
  }
}

/**
 * Валидация учетных данных
 */
export function validateCredentials(
  username: string,
  password: string
): User | null {
  const user = findUserByUsername(username);

  if (!user) {
    return null;
  }

  if (user.password !== password) {
    return null;
  }

  return user;
}

/**
 * Получение всех пользователей (для отладки)
 */
export function getAllUsers(): User[] {
  return users;
}

/**
 * Получение всех сессий (для отладки)
 */
export function getAllSessions(): Session[] {
  return sessions;
}
