'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Examiner } from '@/models/Examiner';
import { getCandidats } from '@/services/directeur-ced/operation-ced';
import styles from './directeur-ced-candidat.module.css';

export default function DirecteurCedCandidat() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [candidats, setCandidats] = useState<Examiner[]>([]);

  const getCandidatsList = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    getCandidats()
      .then((data) => {
        setLoading(false);
        setItemsCount(data.count);
        setCandidats(data.results);
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setAlert({ type: 'success', message: 'success' });
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  useEffect(() => {
    getCandidatsList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onIndexChange = (offset: number) => {
    if (loading) return;
    setLoading(true);
    getCandidats(offset)
      .then((d) => {
        setCandidats(d.results);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className={styles.root}>
      {alert && <Alert data={alert} />}
      {loading && <Alert data={alert} />}

      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th scope="col" className="w-7">
                  Cne
                </th>
                <th scope="col" className="w-15">
                  Candidat
                </th>
                <th scope="col" className="w-13">
                  Sujet
                </th>
                <th scope="col" className="w-13">
                  Directeur
                </th>
                <th scope="col" className="w-13">
                  co-directeur
                </th>
                <th scope="col" className="w-43">
                  Formation Doctorale
                </th>
                <th scope="col" className="w-43">
                  laboratoire
                </th>
              </tr>
            </thead>
            <tbody>
              {candidats.map((c) => (
                <tr key={c.id}>
                  <td>{c.candidat.cne}</td>
                  <td>
                    {c.candidat.nom} {c.candidat.prenom}
                  </td>
                  <td>{c.sujet.titre}</td>
                  <td>
                    {c.sujet.professeur.nom} {c.sujet.professeur.prenom}
                  </td>
                  <td>{(c.sujet as any)['coDirecteur'] ?? ''}</td>
                  <td>{(c.sujet as any)['formationDoctorale'] ?? ''}</td>
                  <td>{(c.sujet as any)['laboratoire'] ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {candidats.length > 0 && (
          <OffsetPagination
            itemsCount={itemsCount ?? 0}
            itemsPerPage={50}
            onIndexChange={onIndexChange}
          />
        )}
      </div>
    </div>
  );
}
