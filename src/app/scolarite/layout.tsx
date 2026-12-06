'use client';

import { RequireGroup } from '@/components/RequireGroup';
import { D_SCOLARITE_GROUP_NAME } from '@/lib/constants';
import Container from '@/components/scolarite/Container';

export default function ScolariteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireGroup group={D_SCOLARITE_GROUP_NAME} redirectTo="/home/connexion">
      <Container>{children}</Container>
    </RequireGroup>
  );
}
