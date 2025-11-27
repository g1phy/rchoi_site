'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFormValidation } from '@/hooks/useFormValidation';
import { validateRequiredField } from '@/lib/validation';
import { setAuthCookie } from '@/lib/auth';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import FormField from './FormField';
import Link from 'next/link';

interface LoginFormValues {
  username: string;
  password: string;
}

export default function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useFormValidation<LoginFormValues>({
    initialValues: {
      username: '',
      password: '',
    },
    validate: (values) => {
      const errors: Partial<Record<keyof LoginFormValues, string>> = {};

      // Валидация username
      const usernameValidation = validateRequiredField(values.username, 'Имя пользователя');
      if (!usernameValidation.isValid) {
        errors.username = usernameValidation.error;
      }

      // Валидация password
      const passwordValidation = validateRequiredField(values.password, 'Пароль');
      if (!passwordValidation.isValid) {
        errors.password = passwordValidation.error;
      }

      return errors;
    },
  });

  const onSubmit = async (formValues: LoginFormValues) => {
    setAlert(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formValues),
      });

      const data = await response.json();

      if (!response.ok) {
        setAlert({ type: 'error', message: data.error || 'Ошибка авторизации' });
        return;
      }

      // Сохранение sessionId в cookie
      setAuthCookie(data.sessionId);

      setAlert({ type: 'success', message: 'Вход выполнен успешно' });

      // Редирект на страницу профиля через 1 секунду
      setTimeout(() => {
        router.push('/profile');
      }, 1000);
    } catch (error) {
      setAlert({ type: 'error', message: 'Произошла ошибка сервера' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <FormField
        label="Имя пользователя"
        name="username"
        error={touched.username ? errors.username : undefined}
        required
      >
        <Input
          type="text"
          name="username"
          value={values.username}
          onChange={handleChange('username')}
          onBlur={handleBlur('username')}
          placeholder="Введите имя пользователя"
          error={touched.username ? errors.username : undefined}
          disabled={isLoading}
          autoComplete="username"
        />
      </FormField>

      <FormField
        label="Пароль"
        name="password"
        error={touched.password ? errors.password : undefined}
        required
      >
        <Input
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange('password')}
          onBlur={handleBlur('password')}
          placeholder="Введите пароль"
          error={touched.password ? errors.password : undefined}
          disabled={isLoading}
          autoComplete="current-password"
        />
      </FormField>

      <Button type="submit" isLoading={isLoading} disabled={isLoading}>
        Войти
      </Button>

      <p className="text-center text-sm text-gray-400">
        Нет аккаунта?{' '}
        <Link href="/register" className="text-primary hover:text-primary-hover transition-colors">
          Зарегистрироваться
        </Link>
      </p>
    </form>
  );
}
