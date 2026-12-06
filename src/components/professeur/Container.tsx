'use client';

import HeaderProf from './HeaderProf';
import Options from './Options';
import styles from './container.module.css';

export default function Container({ children }: { children?: React.ReactNode }) {
  return (
    <div className={styles.root}>
      <HeaderProf />
      <Options />
      {children}
    </div>
  );
}
