'use client';

import Header from './Header';
import styles from './container.module.css';

export default function Container({ children }: { children?: React.ReactNode }) {
  return (
    <div className={styles.root}>
      <Header />
      {children}
    </div>
  );
}
