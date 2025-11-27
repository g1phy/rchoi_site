'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthCookie } from '@/lib/auth';
import Spinner from '@/components/ui/Spinner';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const sessionId = getAuthCookie();

      if (!sessionId) {
        router.push('/login');
        return;
      }

      try {
        const response = await fetch('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${sessionId}`,
          },
        });

        if (response.ok) {
          router.push('/profile');
        } else {
          router.push('/login');
        }
      } catch (error) {
        router.push('/login');
      }
    };

    checkAuth();
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <Spinner size="lg" />
    </main>
  );
}
