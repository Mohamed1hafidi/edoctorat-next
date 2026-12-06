'use client';

/* eslint-disable @typescript-eslint/no-unused-vars */

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Inscription } from '@/models/Inscription';
import { fetchPoleInscriptions } from '@/services/directeur-pole/pole-inscription';
import styles from './pole-inscription.module.css';

export default function PoleInscription() {
  const [pInscriptions, setPInscriptions] = useState<Inscription[]>([]);
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [, setLoading] = useState(false);
  const [sujet_, setSujet_] = useState('');
  const [formationDoctorale_, setFormationDoctorale_] = useState('');
  const [errorText, setErrorText] = useState('');
  const [candidat_, setCandidat_] = useState('');
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);

  const getPoleInscriptions = () => {
    fetchPoleInscriptions()
      .then((x) => {
        setPInscriptions(x.results);
        setIsFetchingItems(false);
        setItemsCount(x.count);
      })
      .catch(() => {
        setAlert({ type: 'loading', message: 'error lors de la suppression' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  useEffect(() => {
    getPoleInscriptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchFormation = () => {
    if (formationDoctorale_ === '') {
      getPoleInscriptions();
    } else {
      setPInscriptions((prev) =>
        prev.filter((res) =>
          ((res as any)['formationDoctorale'] ?? '')
            .toLocaleLowerCase()
            .match(formationDoctorale_.toLocaleLowerCase())
        )
      );
    }
  };

  const searchSujet = () => {
    if (sujet_ === '') {
      getPoleInscriptions();
    } else {
      setPInscriptions((prev) =>
        prev.filter((res) =>
          res.sujet.titre
            .toLocaleLowerCase()
            .match(sujet_.toLocaleLowerCase())
        )
      );
    }
  };

  const searchCandidat = () => {
    if (candidat_ === '') {
      getPoleInscriptions();
    } else {
      setPInscriptions((prev) =>
        prev.filter((res) =>
          res.candidat.nom
            .toLocaleLowerCase()
            .match(candidat_.toLocaleLowerCase())
        )
      );
    }
  };

  const onIndexChange = (offset: number) => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    fetchPoleInscriptions(offset)
      .then((d) => {
        setPInscriptions(d.results);
      })
      .finally(() => setIsFetchingItems(false));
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
                  Titre Sujet
                </th>
                <th scope="col" className="w-7">
                  {' '}
                  CNE{' '}
                </th>
                <th scope="col" className="w-15">
                  Nom et Prénom
                </th>
                <th scope="col" className="w-7">
                  Date Dépôt
                </th>
                <th scope="col" className="w-23">
                  Directeur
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
              {pInscriptions.map((c) => (
                <tr key={c.id}>
                  <td>{c.sujet.titre}</td>
                  <td>{c.candidat.cne}</td>
                  <td>
                    {c.candidat.nom} {c.candidat.prenom}
                  </td>
                  <td> {c.dateDiposeDossier} </td>
                  <td>{(c.sujet as any)['directeur']}</td>
                  <td>{(c.sujet as any)['laboratoire']}</td>
                  <td>{(c.sujet as any)['formationDoctorale']}</td>
                  <td>{(c.sujet as any)['ced']}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pInscriptions.length > 0 && (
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
