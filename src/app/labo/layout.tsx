'use client';

import { RequireGroup } from '@/components/RequireGroup';
import MainLabo from '@/components/directeur-labo/MainLabo';
import { D_LABO_GROUP_NAME } from '@/lib/constants';

export default function LaboLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireGroup group={D_LABO_GROUP_NAME} redirectTo="/home/connexion">
      <MainLabo>{children}</MainLabo>
    </RequireGroup>
  );
}
