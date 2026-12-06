'use client';

import styles from './directeur-labo.module.css';

export default function DirecteurLaboShell({
  children,
}: {
  children?: React.ReactNode;
}) {
  return <div className={styles.root}>{children}</div>;
}
