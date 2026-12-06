'use client';

import { Welcome } from './Welcome';
import { Description } from './Description';
import { Calendrier } from './Calendrier';
import { Formations } from './Formations';
import { Laboratoires } from './Laboratoires';
import { Conseils } from './Conseils';
import styles from './main.module.css';

export function MainPage() {
  return (
    <div className={styles.bg}>
      <Welcome />
      <div className="col-lg-10 m-auto">
        <Description />
      </div>
      <div className="col-lg-10 m-auto">
        <Calendrier />
      </div>
      <div className="col-lg-10 m-auto">
        <Formations />
      </div>
      <div className="col-lg-10 m-auto">
        <Laboratoires />
      </div>
      <div className="col-lg-10 m-auto">
        <Conseils />
      </div>
    </div>
  );
}
