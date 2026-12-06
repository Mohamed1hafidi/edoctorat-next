'use client';

import styles from './directeur-pole-shell.module.css';

export default function DirecteurPoleShell({
  children,
}: {
  children?: React.ReactNode;
}) {
  return <div className={styles.root}>{children}</div>;
}
