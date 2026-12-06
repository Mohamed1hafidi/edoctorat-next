'use client';

import { useParams } from 'next/navigation';
import { DiplomaByType } from '@/components/candidat/parcours';

export default function Page() {
  const params = useParams();
  const raw = params?.type;
  const value = Array.isArray(raw) ? raw[0] : raw;
  const type = decodeURIComponent(value || '');
  return <DiplomaByType type={type} />;
}
