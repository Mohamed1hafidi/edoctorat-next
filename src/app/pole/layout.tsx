'use client';

import { RequireGroup } from '@/components/RequireGroup';
import { D_POLE_GROUP_NAME } from '@/lib/constants';
import DirecteurMain from '@/components/directeur-pole/DirecteurMain';

export default function PoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireGroup group={D_POLE_GROUP_NAME} redirectTo="/home/connexion">
      <DirecteurMain>{children}</DirecteurMain>
    </RequireGroup>
  );
}
