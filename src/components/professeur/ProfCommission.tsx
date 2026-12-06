'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import type { Commission } from '@/models/Commission';
import { getCommissions } from '@/services/professeur/operations';
import styles from './prof-commission.module.css';

export default function ProfCommission() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [commissions, setCommissions] = useState<Commission[]>([]);

  const loadCommissions = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    getCommissions()
      .then((data) => {
        setLoading(false);
        setCommissions(data as Commission[]);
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
    loadCommissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.root}>
      <Alert data={alert} />

      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th scope="col" className="w-7">
                  Date
                </th>
                <th scope="col" className="w-23">
                  Lieu
                </th>
                <th scope="col" className="w-7">
                  heure
                </th>
                <th scope="col" className="w-23">
                  membres
                </th>
                <th scope="col" className="23">
                  examiner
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
                      {c.participants.map((p) => (
                        <li key={p.id}>
                          {p.nom} {p.prenom}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>PV de la comission</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
