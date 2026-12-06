'use client';

import { useState } from 'react';
import type { Sujet } from '@/models/Sujet';
import styles from './sujet-tree.module.css';

type Props = {
  profNom: string;
  sujets: Sujet[];
  selectedSujetsIds: number[];
  onSujetClick: (sujet: Sujet) => void;
};

export default function SujetTree({
  profNom,
  sujets,
  selectedSujetsIds,
  onSujetClick,
}: Props) {
  const [expand, setExpand] = useState(false);

  const onExpandToggle = () => setExpand((prev) => !prev);

  return (
    <div className={styles.root}>
      <h6
        className={`bg-white${expand ? ' position-sticky' : ''}`}
        style={{ top: 0 }}
      >
        <span className="btn btn-primary" onClick={onExpandToggle}>
          {expand ? '-' : '+'}
        </span>
        <span className="ms-2">{profNom}</span>
      </h6>
      {expand && (
        <div className="mx-3">
          {sujets.map((s) => (
            <p
              key={s.id}
              className={selectedSujetsIds.indexOf(s.id) > -1 ? 'd-none' : ''}
              style={{ cursor: 'pointer' }}
              onClick={() => onSujetClick(s)}
            >
              {s.titre}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
