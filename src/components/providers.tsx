'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { I18nProvider } from '@/lib/i18n';
import { AuthProvider } from '@/lib/auth-context';

function initBootstrap() {
  import('bootstrap/dist/js/bootstrap.bundle.min.js')
    .then((mod: any) => {
      const bootstrap = mod.default || mod;
      document.querySelectorAll('[data-bs-ride="carousel"]').forEach((el) => {
        if ((el as any).__bsCarouselInit) return;
        try {
          const instance = bootstrap.Carousel.getInstance(el);
          if (!instance) {
            new bootstrap.Carousel(el, { ride: 'carousel', interval: 5000 });
          }
          (el as any).__bsCarouselInit = true;
        } catch {
          /* ignore */
        }
      });
    })
    .catch(() => {});
}

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    initBootstrap();
  }, [pathname]);

  return (
    <I18nProvider>
      <AuthProvider>{children}</AuthProvider>
    </I18nProvider>
  );
}
