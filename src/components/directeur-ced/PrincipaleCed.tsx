'use client';

import DirecteurCedHeader from './DirecteurCedHeader';
import DirecteurCedOptions from './DirecteurCedOptions';
import styles from './principale-ced.module.css';

export default function PrincipaleCed({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className={styles.root}>
      <DirecteurCedHeader />
      <DirecteurCedOptions />
      {children}
    </div>
  );
}
