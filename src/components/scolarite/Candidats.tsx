'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import { environment } from '@/lib/environment';
import type { Postuler } from '@/models/Postuler';
import {
  fetchScolariteCandidats,
  updateValider,
} from '@/services/scolarite/operations';
import styles from './candidats.module.css';

export default function Candidats() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [candidats, setCandidats] = useState<Postuler[]>([]);
  const [candidat, setCandidat] = useState<Postuler | undefined>(undefined);
  const [remarque, setRemarque] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const remarqueValid = remarque.length >= 2;

  const getScolariteCandidats = () => {
    setAlert({ type: 'loading', message: 'loading' });
    fetchScolariteCandidats()
      .then((x) => {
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
    getScolariteCandidats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const fun = (c: Postuler) => {
    setCandidat(c);
    setRemarque((c as any)['remarque'] || '');
    setModalOpen(true);
  };

  const onIndexChange = (offset: number) => {
    setAlert({ type: 'loading', message: 'loading' });
    fetchScolariteCandidats(offset)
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

  const applyValider = (valider: boolean) => {
    if (!candidat) return;
    setModalOpen(false);
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    const payload = {
      remarque,
      valider,
    };
    updateValider(payload, candidat.id)
      .then((data) => {
        setLoading(false);
        setCandidats((prev) =>
          prev.map((c) => (c.id === candidat.id ? (data as Postuler) : c))
        );
        setAlert({ type: 'success', message: 'success' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setRemarque('');
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onClickUpdate = () => {
    applyValider(true);
  };

  const invalider = () => {
    applyValider(false);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remarqueValid) return;
    onClickUpdate();
  };

  return (
    <div className={styles.root}>
      <Alert data={alert} />
      <div className="container-fluid mt-3">
        <h3 className="text-primary mt-3 border border-primary text-center p-3 my-3">
          {' '}
          cliquer deux fois sur la ligne pour valider ou invalider le candidat
        </h3>
        <div className="table-responsive">
          <table className="table table-align-middle table-striped table-hover">
            <thead>
              <tr className="table-primary">
                <th scope="col" className="w-7">
                  CNE
                </th>
                <th scope="col" className="w-15">
                  Nom
                </th>
                <th scope="col" className="w-15">
                  Prenom
                </th>
                <th scope="col" className="w-7">
                  Titre Sujet
                </th>
                <th scope="col" className="w-23">
                  Formation Doctorale
                </th>
                <th scope="col" className="w-23">
                  CED
                </th>
                <th scope="col" className="w-23">
                  Labo
                </th>
                <th scope="col" className="w-23">
                  Datre depos dossier
                </th>
                <th scope="col" className="w-23">
                  Remarque
                </th>
                <th scope="col" className="w-23">
                  Valider
                </th>
              </tr>
            </thead>
            <tbody>
              {candidats.map((c) => (
                <tr key={c.id} onDoubleClick={() => fun(c)}>
                  <td>{c.candidat.cne}</td>
                  <td>{c.candidat.nom}</td>
                  <td>{c.candidat.prenom}</td>
                  <td>{c.sujet.titre}</td>
                  <td>{(c.sujet as any)['formationDoctorale']}</td>
                  <td>{(c.sujet as any)['ced']}</td>
                  <td>{(c.sujet as any)['laboratoire']}</td>
                  <td>{(c as any)['dateDiposeDossier']}</td>
                  <td>{(c as any)['remarque']}</td>
                  <td
                    className={
                      (c as any)['valider'] ? 'text-success' : 'text-danger'
                    }
                  >
                    {(c as any)['valider'] ? 'valide' : 'non valide'}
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

      {modalOpen && candidat && (
        <>
          <div
            className="modal fade show"
            tabIndex={-1}
            role="dialog"
            aria-hidden="true"
            style={{ display: 'block' }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <div
              className="modal-dialog modal-dialog-centered w-100 modal-xl"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="exampleModalLongTitle">
                    valide dossier
                  </h5>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <section className="bg-white container-fluid">
                      <div className="container py-5">
                        <div className="row">
                          <div className="col-lg-4">
                            <div className="card mb-4">
                              <div className="card-body bg-light"></div>
                              <div className="card-body text-center img">
                                <img
                                  src={
                                    (candidat.candidat as any)['photo']
                                      ? environment.API_URL +
                                        (candidat.candidat as any)['photo']
                                      : '/assets/images/unknown_pic.jpg'
                                  }
                                  alt="avatar"
                                  className="img-fluid"
                                />
                                <h5 className="my-3">
                                  {candidat.candidat.prenom}{' '}
                                  {candidat.candidat.nom}
                                </h5>
                                <p className="mb-3">{candidat.candidat.cne}</p>
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-8">
                            <div className="card mb-4">
                              <div className="card-body">
                                <h3 className="mb-2">Information</h3>
                                <div className="row">
                                  <div className="col-lg-12">
                                    <div className="row">
                                      <div className="col-sm-3">
                                        <p className="mb-0">Titre Sujet</p>
                                      </div>
                                      <div className="col-sm-9">
                                        <p className="text-muted mb-0">
                                          {candidat.sujet.titre}
                                        </p>
                                      </div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                      <div className="col-sm-4">
                                        <p className="mb-0">
                                          Formation Doctorale
                                        </p>
                                      </div>
                                      <div className="col-sm-8">
                                        <p className="text-muted mb-0">
                                          {
                                            (candidat.sujet as any)[
                                              'formationDoctorale'
                                            ]
                                          }
                                        </p>
                                      </div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                      <div className="col-sm-4">
                                        <p className="mb-0">ced</p>
                                      </div>
                                      <div className="col-sm-8">
                                        <p className="text-muted mb-0">
                                          {(candidat.sujet as any)['ced']}
                                        </p>
                                      </div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                      <div className="col-sm-4">
                                        <p className="mb-0">laboratoire</p>
                                      </div>
                                      <div className="col-sm-8">
                                        <p className="text-muted mb-0">
                                          {
                                            (candidat.sujet as any)[
                                              'laboratoire'
                                            ]
                                          }
                                        </p>
                                      </div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                      <div className="col-sm-4">
                                        <p className="mb-0">
                                          Datre depos dossier
                                        </p>
                                      </div>
                                      <div className="col-sm-8">
                                        <p className="text-muted mb-0">
                                          {
                                            (candidat as any)[
                                              'dateDiposeDossier'
                                            ]
                                          }
                                        </p>
                                      </div>
                                    </div>
                                    <hr />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>

                  <form onSubmit={onSubmit}>
                    <div className="form-group mb-3">
                      <label htmlFor="my-textarea" className="mb-3">
                        Remarque
                      </label>
                      <input
                        maxLength={100}
                        placeholder="dossier complet ou incomplet ...."
                        id="my-textarea"
                        className="form-control"
                        name=""
                        value={remarque}
                        onChange={(e) => setRemarque(e.target.value)}
                      />
                    </div>
                    <div className="modal-footer">
                      <button
                        className="btn btn-secondary"
                        type="button"
                        onClick={() => setModalOpen(false)}
                      >
                        annuler
                      </button>
                      <button
                        className="btn btn-danger btn-confirmer"
                        type="button"
                        disabled={!remarqueValid}
                        onClick={() => invalider()}
                      >
                        invalider
                      </button>
                      <button
                        className="btn btn-primary btn-confirmer"
                        type="submit"
                        disabled={!remarqueValid}
                      >
                        valider
                      </button>
                    </div>
                  </form>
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
