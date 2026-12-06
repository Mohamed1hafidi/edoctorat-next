'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Postuler } from '@/models/Postuler';
import { fetchPoleCandidats } from '@/services/directeur-pole/pole-candidats';
import styles from './pole-candidat.module.css';

export default function PoleCandidat() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [candidats, setCandidats] = useState<Postuler[]>([]);
  const [, setIsFetchingItems] = useState(true);

  const getPoleSubjects = () => {
    setAlert({ type: 'loading', message: 'loading' });
    fetchPoleCandidats()
      .then((x) => {
        setIsFetchingItems(false);
        setCandidats(x.results);
        setItemsCount(x.count);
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
    getPoleSubjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onIndexChange = (offset: number) => {
    setAlert({ type: 'loading', message: 'loading' });
    fetchPoleCandidats(offset)
      .then((d) => {
        setCandidats(d.results);
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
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
                  Titre Sujet
                </th>
                <th scope="col" className="w-23">
                  Directeur
                </th>
                <th scope="col" className="w-7">
                  Co-Directeur
                </th>
                <th
                  data-field="CNE"
                  data-filter-control="input"
                  data-sortable="true"
                  scope="col"
                  className="w-7"
                >
                  CNE
                </th>
                <th scope="col" className="w-15">
                  Nom
                </th>
                <th scope="col" className="w-15">
                  Prenom
                </th>
                <th scope="col" className="w-23">
                  Labo
                </th>
                <th scope="col" className="w-23">
                  Formation Doctorale
                </th>
                <th scope="col" className="23">
                  CED
                </th>
              </tr>
            </thead>
            <tbody>
              {candidats.map((c) => (
                <tr key={c.id}>
                  <td>{c.sujet.titre}</td>
                  <td>
                    {c.sujet.professeur.nom} {c.sujet.professeur.prenom}
                  </td>
                  <td>{(c.sujet as any)['coDirecteur']}</td>
                  <td>{c.candidat.cne}</td>
                  <td>{c.candidat.nom}</td>
                  <td>{c.candidat.prenom}</td>
                  <td>{(c.sujet as any)['laboratoire']}</td>
                  <td>{(c.sujet as any)['formationDoctorale']}</td>
                  <td>{(c.sujet as any)['ced']}</td>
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
