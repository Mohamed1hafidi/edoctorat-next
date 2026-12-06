'use client';

import HeaderPole from './HeaderPole';
import styles from './directeur-main.module.css';

export default function DirecteurMain({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className={`container-scroller ${styles.root}`}>
      <HeaderPole />
      {children}
    </div>
  );
}
