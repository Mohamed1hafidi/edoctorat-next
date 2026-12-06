'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Examiner } from '@/models/Examiner';
import type Result from '@/models/Result';
import { getResultats } from '@/services/professeur/operations';
import styles from './prof-resultat.module.css';

export default function ProfResultat() {
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [resultats, setResultats] = useState<Examiner[]>([]);

  const loadResultats = () => {
    getResultats()
      .then((data) => {
        setLoading(false);
        setAlert({ type: 'success', message: 'success' });
        const resultat = data as Result<Examiner>;
        setItemsCount(resultat.count);
        setResultats(resultat.results);
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  useEffect(() => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    loadResultats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onIndexChange = (offset: number) => {
    if (loading) return;
    setLoading(true);
    getResultats(offset)
      .then((data) => {
        setLoading(false);
        setAlert({ type: 'success', message: 'success' });
        const resultat = data as Result<Examiner>;
        setResultats(resultat.results);
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  return (
    <div className={styles.root}>
      {alert && <Alert data={alert} />}

      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th scope="col" className="w-7">
                  Sujet
                </th>
                <th scope="col" className="w-7">
                  cne
                </th>
                <th scope="col" className="w-7">
                  Candidat
                </th>
                <th scope="col" className="w-7">
                  Note dossier
                </th>
                <th scope="col" className="w-7">
                  Note Entretien
                </th>
                <th scope="col" className="w-7">
                  Moyenne generale
                </th>
                <th scope="col" className="w-7">
                  Decision
                </th>
              </tr>
            </thead>
            <tbody>
              {resultats.map((r) => (
                <tr key={r.id}>
                  <td>{r.sujet.titre}</td>
                  <td>{r.candidat.cne}</td>
                  <td>
                    {r.candidat.nom} {r.candidat.prenom}
                  </td>
                  <td>{r.noteDossier}</td>
                  <td>{r.noteEntretien}</td>
                  <td>{(r.noteDossier + r.noteEntretien) / 2}</td>
                  <td>{r.decision}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {resultats.length > 0 && (
            <OffsetPagination
              itemsCount={itemsCount as number}
              itemsPerPage={50}
              onIndexChange={onIndexChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}
