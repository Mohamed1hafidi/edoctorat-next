'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Commission } from '@/models/Commission';
import { getCommissions } from '@/services/directeur-pole/pole-commission';
import styles from './pole-commission.module.css';

export default function PoleCommission() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [isFetchingItems, setIsFetchingItems] = useState(true);

  useEffect(() => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    getCommissions()
      .then((data) => {
        setIsFetchingItems(false);
        setItemsCount(data.count);
        setCommissions(data.results);
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setAlert({ type: 'success', message: 'success' });
        setTimeout(() => setAlert(undefined), 3000);
      });
  }, []);

  const onIndexChange = (offset: number) => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    getCommissions(offset)
      .then((d) => {
        setCommissions(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <div className={styles.root}>
      {alert && <Alert data={alert} />}
      <div className="container-fluid mt-3">
        <div className="table-responsive">
          {!isFetchingItems && (
            <table className="table table-align-middle">
              <thead>
                <tr className="table-primary">
                  <th scope="col" className="w-13">
                    date
                  </th>
                  <th scope="col" className="w-13">
                    heure
                  </th>
                  <th scope="col" className="w-15">
                    lieu
                  </th>
                  <th scope="col" className="w-43">
                    sujet
                  </th>
                  <th scope="col" className="w-43">
                    membres
                  </th>
                  <th scope="col" className="w-43">
                    Labo
                  </th>
                  <th scope="col" className="w-43">
                    CED
                  </th>
                </tr>
              </thead>
              <tbody>
                {commissions.map((c) => (
                  <tr key={c.id}>
                    <td>{c.dateCommission}</td>
                    <td>{c.heure}</td>
                    <td>{c.lieu}</td>
                    <td>
                      <ul>
                        {c.sujets.map((s) => (
                          <li key={s.id}>{s.titre}</li>
                        ))}
                      </ul>
                    </td>
                    <td>
                      <ul>
                        {c.participants.map((p) => (
                          <li key={p.id}>
                            {p.nom} {p.prenom}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td>{c.labo}</td>
                    <td>ced</td>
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
        {commissions.length > 0 && (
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
