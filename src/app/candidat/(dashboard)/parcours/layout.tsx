'use client';

import ParcoursMiniHeader from '@/components/candidat/ParcoursMiniHeader';

export default function ParcoursLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ParcoursMiniHeader>{children}</ParcoursMiniHeader>;
}
