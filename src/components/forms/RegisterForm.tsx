'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFormValidation } from '@/hooks/useFormValidation';
import {
  validateUsername,
  validateEmail,
  validatePassword,
  validatePasswordMatch,
} from '@/lib/validation';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import FormField from './FormField';
import Link from 'next/link';

interface RegisterFormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterForm() {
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
    setFieldError,
  } = useFormValidation<RegisterFormValues>({
    initialValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validate: (values) => {
      const errors: Partial<Record<keyof RegisterFormValues, string>> = {};

      // Валидация username
      const usernameValidation = validateUsername(values.username);
      if (!usernameValidation.isValid) {
        errors.username = usernameValidation.error;
      }

      // Валидация email
      const emailValidation = validateEmail(values.email);
      if (!emailValidation.isValid) {
        errors.email = emailValidation.error;
      }

      // Валидация password
      const passwordValidation = validatePassword(values.password);
      if (!passwordValidation.isValid) {
        errors.password = passwordValidation.error;
      }

      // Валидация confirmPassword
      const passwordMatchValidation = validatePasswordMatch(
        values.password,
        values.confirmPassword
      );
      if (!passwordMatchValidation.isValid) {
        errors.confirmPassword = passwordMatchValidation.error;
      }

      return errors;
    },
  });

  // Real-time валидация совпадения паролей
  useEffect(() => {
    if (values.confirmPassword && touched.confirmPassword) {
      const passwordMatchValidation = validatePasswordMatch(
        values.password,
        values.confirmPassword
      );
      if (!passwordMatchValidation.isValid) {
        setFieldError('confirmPassword', passwordMatchValidation.error!);
      }
    }
  }, [values.password, values.confirmPassword, touched.confirmPassword, setFieldError]);

  const onSubmit = async (formValues: RegisterFormValues) => {
    setAlert(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formValues),
      });

      const data = await response.json();

      if (!response.ok) {
        setAlert({ type: 'error', message: data.error || 'Ошибка регистрации' });
        return;
      }

      setAlert({ type: 'success', message: data.message });

      // Редирект на страницу логина через 1.5 секунды
      setTimeout(() => {
        router.push('/login');
      }, 1500);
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
        label="Email"
        name="email"
        error={touched.email ? errors.email : undefined}
        required
      >
        <Input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange('email')}
          onBlur={handleBlur('email')}
          placeholder="example@email.com"
          error={touched.email ? errors.email : undefined}
          disabled={isLoading}
          autoComplete="email"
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
          autoComplete="new-password"
        />
      </FormField>

      <FormField
        label="Подтверждение пароля"
        name="confirmPassword"
        error={touched.confirmPassword ? errors.confirmPassword : undefined}
        required
      >
        <Input
          type="password"
          name="confirmPassword"
          value={values.confirmPassword}
          onChange={handleChange('confirmPassword')}
          onBlur={handleBlur('confirmPassword')}
          placeholder="Повторите пароль"
          error={touched.confirmPassword ? errors.confirmPassword : undefined}
          disabled={isLoading}
          autoComplete="new-password"
        />
      </FormField>

      <Button type="submit" isLoading={isLoading} disabled={isLoading}>
        Зарегистрироваться
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Уже есть аккаунт?{' '}
        <Link href="/login" className="text-primary hover:text-primary-hover transition-colors font-medium">
          Войти
        </Link>
      </p>
    </form>
  );
}
