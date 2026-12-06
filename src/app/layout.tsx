import type { Metadata } from 'next';
import Script from 'next/script';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './globals.css';
import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  title: 'USMBA | E doctorat',
  description:
    "e-doctorat : USMBA | université sidi Mohamed ben Abdellah | une plateforme pour la gestion des candidatures en e doctorat",
  keywords:
    'USMBA | e doctorat | université sidi Mohamed ben Abdellah | anouar bakouch | kelvin clark owuso | alae yaden | akram mohamed ibriz',
  authors: [
    { name: 'anouar bakouch' },
    { name: 'kelvin clark owuso' },
    { name: 'alae yaden' },
    { name: 'akram mohamed ibriz' },
  ],
  icons: { icon: '/assets/images/browser-logo.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href="/assets/css/keyboard.css" />
        <Script src="/assets/js/keyboard.js" strategy="beforeInteractive" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
