'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import type { Commission } from '@/models/Commission';
import { getCommissions } from '@/services/directeur-ced/operation-ced';
import styles from './directeur-ced-commission.module.css';

export default function DirecteurCedCommission() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [commissions, setCommissions] = useState<Commission[]>([]);

  useEffect(() => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    getCommissions()
      .then((data) => {
        setLoading(false);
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
                  date
                </th>
                <th scope="col" className="w-23">
                  Lieu
                </th>
                <th scope="col" className="w-7">
                  Heure
                </th>
                <th scope="col" className="w-23">
                  Sujets
                </th>
                <th scope="col" className="w-23">
                  Membres
                </th>
                <th scope="col" className="w-23">
                  laboratoire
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
