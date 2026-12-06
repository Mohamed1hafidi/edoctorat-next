'use client';

import { RequireGroup } from '@/components/RequireGroup';
import { D_CED_GROUP_NAME } from '@/lib/constants';
import PrincipaleCed from '@/components/directeur-ced/PrincipaleCed';

export default function CedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireGroup group={D_CED_GROUP_NAME} redirectTo="/home/connexion">
      <PrincipaleCed>{children}</PrincipaleCed>
    </RequireGroup>
  );
}
