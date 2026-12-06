'use client';

import PrincipaleCed from './PrincipaleCed';
import styles from './main-ced.module.css';

export default function MainCed({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className={styles.root}>
      <PrincipaleCed>{children}</PrincipaleCed>
    </div>
  );
}
