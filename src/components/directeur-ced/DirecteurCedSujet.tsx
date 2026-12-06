'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { FormationDoctorale } from '@/models/FormationDoctorale';
import type { Professeur } from '@/models/Professeur';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';
import {
  getFormationDoctorales,
  getProfesseurs,
  getSujets,
} from '@/services/directeur-ced/operation-ced';
import styles from './directeur-ced-sujet.module.css';

export default function DirecteurCedSujet() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [sujets, setSujets] = useState<Sujet[]>([]);
  const [, setProfesseurs] = useState<Professeur[]>([]);
  const [, setFormationDoctorales] = useState<FormationDoctorale[]>([]);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);

  useEffect(() => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    getSujets()
      .then((res) => {
        setSujets(res.results);
        setItemsCount(res.count);
        setIsFetchingItems(false);
        return getProfesseurs();
      })
      .then((data) => {
        const result = data as Result<Professeur>;
        setProfesseurs(result.results);
        return getFormationDoctorales();
      })
      .then((data) => {
        const result = data as Result<FormationDoctorale>;
        setFormationDoctorales(result.results);
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setAlert({ type: 'success', message: 'Bienvenue' });
        setTimeout(() => setAlert(undefined), 3000);
      });
  }, []);

  const onIndexChange = (offset: number) => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    getSujets(offset)
      .then((d) => {
        setSujets(d.results);
      })
      .finally(() => setIsFetchingItems(false));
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
                  Titre Sujet
                </th>
                <th scope="col" className="w-23">
                  Description
                </th>
                <th scope="col" className="w-7">
                  co-directeur
                </th>
                <th scope="col" className="w-23">
                  Formation Doctorale
                </th>
              </tr>
            </thead>
            {!isFetchingItems && (
              <tbody>
                {sujets.map((s) => (
                  <tr key={s.id} className="align-text-bottom">
                    <td>{s.titre}</td>
                    <td>{s?.description}</td>
                    <td>
                      {s.coDirecteur?.nom} {s.coDirecteur?.prenom}
                    </td>
                    <td>{s.formationDoctorale?.titre}</td>
                  </tr>
                ))}
              </tbody>
            )}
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
          </table>
          {sujets.length > 0 && (
            <OffsetPagination
              itemsCount={itemsCount ?? 0}
              itemsPerPage={50}
              onIndexChange={onIndexChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}
