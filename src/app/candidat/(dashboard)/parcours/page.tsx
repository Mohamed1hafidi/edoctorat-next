import { redirect } from 'next/navigation';
import { DiplomeType } from '@/enums/DiplomeType';

export default function Page() {
  redirect(`/candidat/parcours/${encodeURIComponent(DiplomeType.BAC)}`);
}
