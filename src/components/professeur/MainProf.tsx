'use client';

import Container from './Container';
import styles from './main-prof.module.css';

export default function MainProf({ children }: { children?: React.ReactNode }) {
  return (
    <div className={styles.root}>
      <Container>{children}</Container>
    </div>
  );
}
