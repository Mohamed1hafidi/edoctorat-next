'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Examiner } from '@/models/Examiner';
import { getCandidats } from '@/services/directeur-labo/operations';
import styles from './candidats-labo.module.css';

export default function CandidatsLabo() {
  const router = useRouter();
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [candidats, setCandidats] = useState<Examiner[]>([]);

  const getCandidatsData = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    getCandidats()
      .then((data) => {
        setLoading(false);
        setItemsCount(data.count);
        setCandidats(data.results);
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  useEffect(() => {
    getCandidatsData();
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

  const voirProfile = (c: Examiner) => {
    router.push(`/candidat/profil?id=${c.candidat.id}`);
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
              </tr>
            </thead>
            <tbody>
              {candidats.map((c) => (
                <tr key={c.id}>
                  <td>
                    <button
                      className="btn btn-light text-primary"
                      type="button"
                      onClick={() => voirProfile(c)}
                    >
                      {c.candidat.cne}
                    </button>
                  </td>
                  <td>
                    {c.candidat.nom} {c.candidat.prenom}
                  </td>
                  <td>{c.sujet.titre}</td>
                  <td>
                    {c.sujet.professeur.nom} {c.sujet.professeur.prenom}
                  </td>
                  <td>
                    {(c.sujet as any)['coDirecteur']
                      ? String((c.sujet as any)['coDirecteur'])
                      : ''}
                  </td>
                  <td>
                    {(c.sujet as any)['formationDoctorale']
                      ? String((c.sujet as any)['formationDoctorale'])
                      : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {candidats.length > 0 && (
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
