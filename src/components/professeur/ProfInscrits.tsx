'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Inscription } from '@/models/Inscription';
import { getMesInscrits } from '@/services/professeur/operations';
import styles from './prof-inscrits.module.css';

export default function ProfInscrits() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);

  useEffect(() => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });

    getMesInscrits()
      .then((x) => {
        setLoading(false);
        setInscriptions(x.results);
        setItemsCount(x.count);
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 3000);
      });
  }, []);

  const onIndexChange = (offset: number) => {
    if (loading) return;
    setLoading(true);
    getMesInscrits(offset)
      .then((d) => {
        setInscriptions(d.results);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className={styles.root}>
      <Alert data={alert} />

      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th scope="col" className="w-7">
                  cne
                </th>
                <th scope="col" className="w-15">
                  nom
                </th>
                <th scope="col" className="w-13">
                  prenom
                </th>
                <th scope="col" className="w-43">
                  axe | titre
                </th>
              </tr>
            </thead>
            <tbody>
              {inscriptions.map((i) => (
                <tr key={i.id}>
                  <td>{i.candidat.cne}</td>
                  <td>{i.candidat.nom}</td>
                  <td>{i.candidat.prenom}</td>
                  <td>{i.sujet.titre}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {inscriptions.length > 0 && (
          <OffsetPagination
            itemsCount={itemsCount as number}
            itemsPerPage={50}
            onIndexChange={onIndexChange}
          />
        )}
      </div>
    </div>
  );
}
