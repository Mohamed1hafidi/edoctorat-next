'use client';

import { RequireGroup } from '@/components/RequireGroup';
import { PROFESSEUR_GROUP_NAME } from '@/lib/constants';
import Container from '@/components/professeur/Container';

export default function ProfesseurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireGroup group={PROFESSEUR_GROUP_NAME} redirectTo="/home/connexion">
      <Container>{children}</Container>
    </RequireGroup>
  );
}
