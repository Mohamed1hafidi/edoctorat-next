'use client';

import { RequireGroup } from '@/components/RequireGroup';
import { CANDIDAT_GROUP_NAME } from '@/lib/constants';
import Container from '@/components/candidat/Container';

export default function CandidatDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireGroup
      group={CANDIDAT_GROUP_NAME}
      redirectTo="/home/candidat/login"
    >
      <Container>{children}</Container>
    </RequireGroup>
  );
}
