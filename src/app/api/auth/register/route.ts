import { NextRequest, NextResponse } from 'next/server';
import {
  validateUsername,
  validateEmail,
  validatePassword,
  validatePasswordMatch,
} from '@/lib/validation';
import { createUser, findUserByUsername, findUserByEmail } from '@/lib/storage';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password, confirmPassword } = body;

    // Проверка наличия всех полей
    if (!username || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { success: false, error: 'Заполните все поля' },
        { status: 400 }
      );
    }

    // Валидация username
    const usernameValidation = validateUsername(username);
    if (!usernameValidation.isValid) {
      return NextResponse.json(
        { success: false, error: usernameValidation.error },
        { status: 400 }
      );
    }

    // Проверка уникальности username
    const existingUser = findUserByUsername(username);
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Это имя уже занято' },
        { status: 400 }
      );
    }

    // Валидация email
    const emailValidation = validateEmail(email);
    if (!emailValidation.isValid) {
      return NextResponse.json(
        { success: false, error: emailValidation.error },
        { status: 400 }
      );
    }

    // Проверка уникальности email
    const existingEmail = findUserByEmail(email);
    if (existingEmail) {
      return NextResponse.json(
        { success: false, error: 'Этот email уже используется' },
        { status: 400 }
      );
    }

    // Валидация password
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      return NextResponse.json(
        { success: false, error: passwordValidation.error },
        { status: 400 }
      );
    }

    // Проверка совпадения паролей
    const passwordMatchValidation = validatePasswordMatch(
      password,
      confirmPassword
    );
    if (!passwordMatchValidation.isValid) {
      return NextResponse.json(
        { success: false, error: passwordMatchValidation.error },
        { status: 400 }
      );
    }

    // Создание пользователя
    createUser(username, email, password);

    return NextResponse.json(
      {
        success: true,
        message: 'Регистрация прошла успешно',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'Произошла ошибка сервера' },
      { status: 500 }
    );
  }
}
