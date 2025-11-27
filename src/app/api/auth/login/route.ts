import { NextRequest, NextResponse } from 'next/server';
import { validateCredentials, createSession } from '@/lib/storage';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    // Проверка наличия полей
    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: 'Заполните все поля' },
        { status: 400 }
      );
    }

    // Проверка учетных данных
    const user = validateCredentials(username, password);

    if (!user) {
      // Проверяем, существует ли пользователь
      const { findUserByUsername } = await import('@/lib/storage');
      const existingUser = findUserByUsername(username);

      if (!existingUser) {
        return NextResponse.json(
          { success: false, error: 'Пользователь не существует' },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { success: false, error: 'Неверный пароль' },
        { status: 401 }
      );
    }

    // Создание сессии
    const session = createSession(user.id);

    return NextResponse.json(
      {
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
        },
        sessionId: session.sessionId,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Произошла ошибка сервера' },
      { status: 500 }
    );
  }
}
