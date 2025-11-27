import { NextRequest, NextResponse } from 'next/server';
import { findSession, findUserById } from '@/lib/storage';

export async function GET(request: NextRequest) {
  try {
    // Получение sessionId из заголовка Authorization
    const authHeader = request.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Не авторизован' },
        { status: 401 }
      );
    }

    const sessionId = authHeader.substring(7); // Убираем "Bearer "

    // Поиск сессии
    const session = findSession(sessionId);

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Не авторизован' },
        { status: 401 }
      );
    }

    // Поиск пользователя
    const user = findUserById(session.userId);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Пользователь не найден' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { success: false, error: 'Произошла ошибка сервера' },
      { status: 500 }
    );
  }
}
