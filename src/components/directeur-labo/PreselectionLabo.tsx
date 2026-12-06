'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Candidat } from '@/models/Candidat';
import type { Commission } from '@/models/Commission';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';
import {
  envoyerNotification as sendNotification,
  getCandidatsSujet,
  getCommissions,
  validerCandidat,
} from '@/services/directeur-labo/operations';
import styles from './preselection-labo.module.css';

type CandidatSujet = {
  examiner_id: number;
  candidat: Candidat;
  valider: boolean;
};

export default function PreselectionLabo() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [alert2, setAlert2] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [candidatsSujet, setCandidatsSujet] = useState<CandidatSujet[]>([]);
  const [result, setResult] = useState<Result<any>>({
    count: 0,
    next: null,
    previous: null,
    results: [],
  });
  const [sujetsModalOpen, setSujetsModalOpen] = useState(false);
  const [notifModalOpen, setNotifModalOpen] = useState(false);
  const [notifCommission, setNotifCommission] = useState<
    Commission | undefined
  >(undefined);

  useEffect(() => {
    if (!sujetsModalOpen && !notifModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSujetsModalOpen(false);
        setNotifModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sujetsModalOpen, notifModalOpen]);

  const getCommissionsData = () => {
    return getCommissions().then((data) => {
      setLoading(false);
      setResult(data as Result<Commission>);
      setCommissions(data.results);
      setItemsCount(data.count);
      return data;
    });
  };

  useEffect(() => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    Promise.all([getCommissionsData()])
      .then(() => {
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 3000);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getCandidatsSujetData = (id: number) => {
    return getCandidatsSujet(id).then((data) => {
      setCandidatsSujet(data['data'] as CandidatSujet[]);
      return data;
    });
  };

  const onClickSujet = (s: Sujet) => {
    setCandidatsSujet([]);
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    getCandidatsSujetData(s.id)
      .then(() => {
        setAlert({ type: 'success', message: 'success' });
        setSujetsModalOpen(true);
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const open2 = (c: Commission) => {
    setNotifCommission(c);
    setNotifModalOpen(true);
  };

  const envoyerNotification = (id: number) => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    sendNotification(id)
      .then(() => {
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 300);
      });
  };

  const onIndexChange = (offset: number) => {
    if (loading) return;
    setLoading(true);
    getCommissions(offset)
      .then((d) => {
        setCommissions(d.results);
      })
      .finally(() => setLoading(false));
  };

  const onCandidatSelect = (item: CandidatSujet) => {
    setLoading(true);
    setAlert2({ type: 'loading', message: 'loading' });
    const valider = {
      valider: !item.valider,
    };
    validerCandidat(item.examiner_id, valider)
      .then(() => {
        setCandidatsSujet((prev) =>
          prev.map((x) =>
            x === item ? { ...x, valider: !x.valider } : x
          )
        );
        setAlert2({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert2({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert2(undefined), 300);
      });
  };

  const confirmNotification = () => {
    setNotifModalOpen(false);
    if (notifCommission) envoyerNotification(notifCommission.id);
  };

  return (
    <div className={styles.root}>
      {alert && <Alert data={alert} />}

      <div className="container-fluid mt-3">
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th scope="col" className="w-20">
                  Date
                </th>
                <th scope="col" className="w-20">
                  Lieu
                </th>
                <th scope="col" className="w-20">
                  Heure
                </th>
                <th scope="col" className="w-20 text-center">
                  Sujets
                </th>
                <th scope="col" className="w-20">
                  Actions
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
                    <ul className="list-group list-group-flush">
                      {c.sujets.map((s) => (
                        <li
                          key={s.id}
                          className={`${styles.sujetClicked} list-group-item`}
                          onClick={() => onClickSujet(s)}
                        >
                          <div className="row">
                            <div className="col-8 text-wrap">{s.titre}</div>
                            <div className="col-4 text-wrap">
                              <span className="fw-bold">
                                ( de: {String(s.professeur)} ){' '}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="text-center">
                    <button
                      className="btn btn-danger me-2 btn-sm my-1"
                      type="button"
                      onClick={() => open2(c)}
                    >
                      <i className="bi bi-bell"></i>
                      Envoyer Notification
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {commissions.length > 0 && (
          <OffsetPagination
            itemsCount={itemsCount as number}
            itemsPerPage={50}
            onIndexChange={onIndexChange}
          />
        )}
      </div>

      {sujetsModalOpen && (
        <>
          <div
            className="modal fade show"
            tabIndex={-1}
            role="dialog"
            aria-hidden="true"
            style={{ display: 'block' }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSujetsModalOpen(false);
            }}
          >
            <div
              className="modal-dialog modal-dialog-centered w-100 modal-xl"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="exampleModalLongTitle">
                    l&apos;ajout des candidats
                  </h5>
                </div>
                <div className="modal-body">
                  <Alert data={alert2} />
                  <div className="form-group mb-3">
                    <div className={styles.sujet}>
                      <div className="col-5 border rounded p-2">
                        <h6>Candidats postuler</h6>
                        <div className={`${styles.ex3} mb-2`}>
                          {candidatsSujet.map((s) => (
                            <p
                              key={s.examiner_id}
                              onClick={() => onCandidatSelect(s)}
                              className={styles.op}
                              style={{
                                display: s.valider ? 'none' : 'block',
                              }}
                            >
                              {s.candidat.nom} {s.candidat.prenom}
                            </p>
                          ))}
                        </div>
                      </div>
                      <div className="col-2 d-flex flex-column justify-content-center align-items-center">
                        <h6 className="m-3">
                          ajouter{' '}
                          <i className="bi bi-arrow-right-circle-fill"></i>
                        </h6>
                        <h6 className="m-3">
                          <i className="bi bi-arrow-left-circle-fill"></i>{' '}
                          supprimer
                        </h6>
                      </div>
                      <div className="col-5 border rounded p-2">
                        <h6>Candidats sélectionné</h6>
                        <div className={styles.ex3}>
                          {candidatsSujet.map((s) => (
                            <p
                              key={s.examiner_id}
                              onClick={() => onCandidatSelect(s)}
                              className={styles.op}
                              style={{
                                display: s.valider ? 'block' : 'none',
                              }}
                            >
                              {s.candidat.nom} {s.candidat.prenom}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="modal-footer">
                    <button
                      className="btn btn-secondary"
                      data-dismiss="modal"
                      onClick={() => setSujetsModalOpen(false)}
                      type="button"
                    >
                      annuler
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}

      {notifModalOpen && (
        <>
          <div
            className="modal fade show"
            tabIndex={-1}
            role="dialog"
            aria-hidden="true"
            style={{ display: 'block' }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setNotifModalOpen(false);
            }}
          >
            <div
              className="modal-dialog modal-dialog-centered w-100 modal-l"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="exampleModalLongTitle">
                    Envoie des notification
                  </h5>
                </div>
                <div className="modal-body">
                  <div className="form-group mb-3">
                    <h4 className="text-danger">
                      Est ce que vous voulez envoyer les notifications à tous
                      les candidats sélectionnés ?
                    </h4>
                    <h4 className="text-danger">
                      Cette action est irréversible.{' '}
                    </h4>
                  </div>

                  <div className="modal-footer">
                    <button
                      className="btn btn-secondary"
                      data-dismiss="modal"
                      onClick={() => setNotifModalOpen(false)}
                      type="button"
                    >
                      annuler
                    </button>
                    <button
                      className="btn btn-primary btn-confirmer"
                      type="button"
                      onClick={confirmNotification}
                    >
                      confirmer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </div>
  );
}
