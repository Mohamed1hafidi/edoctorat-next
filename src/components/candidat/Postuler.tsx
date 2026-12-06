'use client';

import ChoisirSujets from './ChoisirSujets';
import Sujets from './Sujets';
import styles from './postuler.module.css';

export default function Postuler() {
  return (
    <div className={`${styles.root} container-fluid`}>
      <div className="col-12">
        <ChoisirSujets />
      </div>
      <div className="col-12">
        <Sujets />
      </div>
    </div>
  );
}
