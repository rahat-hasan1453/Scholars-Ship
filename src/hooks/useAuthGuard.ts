'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Signed-out visitors browse as guests; signed-in users with an unfinished profile go to /onboarding
export function useAuthGuard() {
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.authenticated && !data.user?.onboardingCompleted) {
          router.replace('/onboarding');
        }
      })
      .catch(() => {});
  }, [router]);
}
