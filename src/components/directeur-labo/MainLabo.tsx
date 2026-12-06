'use client';

import HeaderLabo from './HeaderLabo';
import OptionsLabo from './OptionsLabo';
import styles from './main-labo.module.css';

export default function MainLabo({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className={styles.root}>
      <HeaderLabo />
      <OptionsLabo />
      {children}
    </div>
  );
}
