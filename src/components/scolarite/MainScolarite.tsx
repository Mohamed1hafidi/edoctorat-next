'use client';

import Container from './Container';
import styles from './main-scolarite.module.css';

export default function MainScolarite({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className={styles.root}>
      <Container>{children}</Container>
    </div>
  );
}
