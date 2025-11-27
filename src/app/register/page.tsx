import Card from '@/components/ui/Card';
import RegisterForm from '@/components/forms/RegisterForm';

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 animate-fadeIn">
      <div className="w-full max-w-md">
        <Card>
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-2">
              Регистрация
            </h1>
            <p className="text-muted-foreground">
              Создайте новый аккаунт
            </p>
          </div>

          <RegisterForm />
        </Card>
      </div>
    </main>
  );
}
