'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Examiner } from '@/models/Examiner';
import type Result from '@/models/Result';
import { fetchResultats } from '@/services/directeur-labo/labo-sujet';
import styles from './resultats-labo.module.css';

export default function ResultatsLabo() {
  const [candidatInfos, setCandidatInfos] = useState<Result<Examiner>>();
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);

  const loadResultats = () => {
    setAlert({ type: 'loading', message: 'loading' });
    fetchResultats()
      .then((res) => {
        setCandidatInfos(res);
        setIsFetchingItems(false);
        setItemsCount(res.count);
        setAlert({ type: 'success', message: 'Bienvenue' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  useEffect(() => {
    loadResultats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onIndexChange = (offset: number) => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    fetchResultats(offset)
      .then((d) => {
        setCandidatInfos((prev) =>
          prev ? { ...prev, results: d.results } : d
        );
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <div className={styles.root}>
      <Alert data={alert} />
      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr className="table-primary">
                <th scope="col" className="w-7">
                  CNE
                </th>
                <th scope="col" className="w-15" data-field="sujet">
                  sujet
                </th>
                <th scope="col" className="w-13">
                  Candidat
                </th>
                <th scope="col" className="w-13">
                  Note dossier
                </th>
                <th scope="col" className="w-43">
                  Note entretien
                </th>
                <th scope="col" className="w-13">
                  Moyenne generale
                </th>
                <th scope="col" className="w-13">
                  Decision
                </th>
              </tr>
            </thead>
            <tbody>
              {(candidatInfos?.results ?? []).map((cInfos) => (
                <tr key={cInfos.id}>
                  <td className="text-primary fs-bold">{cInfos.candidat.cne}</td>
                  <td>{cInfos.sujet.titre}</td>
                  <td>
                    {cInfos.candidat.prenom} {cInfos.candidat.nom}
                  </td>
                  <td>{cInfos.noteEntretien}</td>
                  <td>{cInfos.noteDossier}</td>
                  <td>{(cInfos.noteDossier + cInfos.noteEntretien) / 2}</td>
                  <td>{cInfos.decision}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {isFetchingItems && (
            <div>
              <h4>
                <img
                  src="/assets/images/connexion/loading.webp"
                  width="300"
                  height="100"
                />
              </h4>
            </div>
          )}

          {candidatInfos && candidatInfos.results.length > 0 && (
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
