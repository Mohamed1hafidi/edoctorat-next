'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Postuler } from '@/models/Postuler';
import { getCandidats } from '@/services/professeur/candidat-prof';
import styles from './prof-candidat.module.css';

export default function ProfCandidat() {
  const router = useRouter();
  const [candidats, setCandidats] = useState<Postuler[]>([]);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setAlert({ type: 'loading', message: 'loading' });
    getCandidats()
      .then((x) => {
        setLoading(true);
        setCandidats(x.results);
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
    getCandidats(offset)
      .then((d) => {
        setCandidats(d.results);
        setItemsCount(d.count);
      })
      .finally(() => setLoading(false));
  };

  const voirProfile = (c: Postuler) => {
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
                <th className="w-10">Cne</th>
                <th className="w-20">Candidat</th>
                <th className="w-40">Sujet</th>
                <th className="w-30">Projet de thèse</th>
              </tr>
            </thead>
            <tbody>
              {candidats.map((c) => (
                <tr key={c.id}>
                  <td className="fs-bold text-primary">
                    <button
                      className="btn btn-light text-primary"
                      type="button"
                      onClick={() => voirProfile(c)}
                    >
                      {c.candidat.cne}
                    </button>
                  </td>
                  <td>
                    {c.candidat.prenom} {c.candidat.nom}
                  </td>
                  <td>{c.sujet.titre}</td>
                  <td>
                    {c.pathFile && (
                      <a
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                        href={c.pathFile}
                        download="pathFile"
                      >
                        <i className="bi bi-cloud-download text-light"></i>
                        télécharger
                      </a>
                    )}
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
