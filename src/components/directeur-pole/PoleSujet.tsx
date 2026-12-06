'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Sujet } from '@/models/Sujet';
import { fetchPoleSujets } from '@/services/directeur-pole/pole-sujet';
import styles from './pole-sujet.module.css';

export default function PoleSujet() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [psujets, setPsujets] = useState<Sujet[]>([]);
  const [sujet_, setSujet_] = useState('');
  const [formationDoctorale_, setFormationDoctorale_] = useState('');
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [laboratoire_, setLaboratoire_] = useState('');

  const getPoleSubjects = () => {
    fetchPoleSujets()
      .then((x) => {
        setIsFetchingItems(false);
        setPsujets(x.results);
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
    getPoleSubjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchFormation = (value: string) => {
    setFormationDoctorale_(value);
    if (value === '') {
      getPoleSubjects();
    } else {
      setPsujets((prev) =>
        prev.filter((res) =>
          (res.formationDoctorale?.titre ?? '')
            .toLocaleLowerCase()
            .match(value.toLocaleLowerCase())
        )
      );
    }
  };

  const searchSujet = (value: string) => {
    setSujet_(value);
    if (value === '') {
      getPoleSubjects();
    } else {
      setPsujets((prev) =>
        prev.filter((res) =>
          res.titre.toLocaleLowerCase().match(value.toLocaleLowerCase())
        )
      );
    }
  };

  const searchLaboratoire = (value: string) => {
    setLaboratoire_(value);
    if (value === '') {
      getPoleSubjects();
    } else {
      setPsujets((prev) =>
        prev.filter((res) =>
          ((res as any)['laboratoire']?.nom ?? '')
            .toLocaleLowerCase()
            .match(value.toLocaleLowerCase())
        )
      );
    }
  };

  const onIndexChange = (offset: number) => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    fetchPoleSujets(offset)
      .then((d) => {
        setPsujets(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <div className={styles.root}>
      <div className="d-flex justify-content-between align-items-center my-3">
        <div className="col-3">
          <input
            className="form-control"
            type="text"
            name=""
            value={sujet_}
            onChange={(e) => searchSujet(e.target.value)}
            pattern="[0-9]*(\.[0-9]+)?"
            placeholder="par sujet"
          />
        </div>

        <div className="col-3">
          <input
            className="form-control"
            type="text"
            name=""
            value={laboratoire_}
            onChange={(e) => searchLaboratoire(e.target.value)}
            pattern="[0-9]*(\.[0-9]+)?"
            placeholder="par laboratoire"
          />
        </div>

        <div className="col-3">
          <input
            className="form-control"
            type="text"
            name=""
            value={formationDoctorale_}
            onChange={(e) => searchFormation(e.target.value)}
            pattern="[0-9]*(\.[0-9]+)?"
            placeholder="par formation doctorale"
          />
        </div>
      </div>
      <div className="container-fluid mt-3">
        {alert && <Alert data={alert} />}
        <div className="table-responsive">
          {!isFetchingItems && (
            <table className="table table-align-middle">
              <thead>
                <tr className="table-primary">
                  <th scope="col" className="w-7">
                    Titre | Sujet | thème
                  </th>
                  <th scope="col" className="w-23">
                    Directeur
                  </th>
                  <th scope="col" className="w-7">
                    Co-Directeur
                  </th>
                  <th scope="col" className="w-23">
                    Labo
                  </th>
                  <th scope="col" className="w-23">
                    Formation Doctorale
                  </th>
                  <th scope="col" className="w-23">
                    CED
                  </th>
                </tr>
              </thead>
              <tbody>
                {psujets.map((ps) => (
                  <tr key={ps.id}>
                    <td>{ps?.titre}</td>
                    <td>
                      {ps?.professeur?.prenom} {ps.professeur?.nom}
                    </td>
                    <td>
                      {ps?.coDirecteur?.prenom} {ps.coDirecteur?.nom}
                    </td>
                    <td>{(ps as any)['laboratoire']?.nom}</td>
                    <td>{ps?.formationDoctorale?.titre}</td>
                    <td>{(ps?.formationDoctorale as any)?.ced?.['titre']}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
        </div>
        {psujets.length > 0 && (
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
