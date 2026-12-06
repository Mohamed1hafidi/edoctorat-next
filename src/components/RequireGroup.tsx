'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

type Props = {
  group: string;
  redirectTo: string;
  children: React.ReactNode;
};

/**
 * Client-side equivalent of the Angular role guards (IsCandidatGuard, IsCEDGuard...).
 */
export function RequireGroup({ group, redirectTo, children }: Props) {
  const { userLoggedInAndInGroup } = useAuth();
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const ok = userLoggedInAndInGroup(group);
    setAllowed(ok);
    setChecked(true);
    if (!ok) router.replace(redirectTo);
  }, [group, redirectTo, router, userLoggedInAndInGroup]);

  if (!checked || !allowed) return null;
  return <>{children}</>;
}
