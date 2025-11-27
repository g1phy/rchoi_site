import { NextRequest, NextResponse } from 'next/server';
import { deleteSession } from '@/lib/storage';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: 'Session ID не указан' },
        { status: 400 }
      );
    }

    // Удаление сессии
    deleteSession(sessionId);

    return NextResponse.json(
      {
        success: true,
        message: 'Выход выполнен успешно',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, error: 'Произошла ошибка сервера' },
      { status: 500 }
    );
  }
}
