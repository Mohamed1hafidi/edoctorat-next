'use client';

import { useEffect, useMemo, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { Commission } from '@/models/Commission';
import type { Professeur } from '@/models/Professeur';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';
import {
  addCommission,
  deleteCommission,
  getCommissions,
  getProfesseurs,
  getSujetsLabo,
  updateSujet,
} from '@/services/directeur-labo/operations';
import SujetTree from './SujetTree';
import styles from './commissions-labo.module.css';

type CommissionForm = {
  date: string;
  heure: string;
  lieu: string;
};

const emptyForm: CommissionForm = { date: '', heure: '', lieu: '' };

type ModalMode = 'add' | 'edit';

export default function CommissionsLabo() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [itemsCountSujets, setItemsCountSujets] = useState<
    number | undefined
  >(undefined);
  const [itemsCountProfs, setItemsCountProfs] = useState<number | undefined>(
    undefined
  );
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [commission, setCommission] = useState<Commission | undefined>(
    undefined
  );
  const [sujets, setSujets] = useState<Sujet[]>([]);
  const [professeurs, setProfesseurs] = useState<Professeur[]>([]);
  const [selectedSujets, setSelectedSujets] = useState<Sujet[]>([]);
  const [selectedSujetsIds, setSelectedSujetsIds] = useState<number[]>([]);
  const [selectedProfs, setSelectedProfs] = useState<Professeur[]>([]);
  const [sujetsIds, setSujetsIds] = useState<number[]>([]);
  const [professeursIds, setProfesseursIds] = useState<number[]>([]);
  const [laboId, setLaboId] = useState<number | undefined>(undefined);
  const [result, setResult] = useState<Result<any>>({
    count: 0,
    next: null,
    previous: null,
    results: [],
  });

  const [form, setForm] = useState<CommissionForm>(emptyForm);
  const [modalMode, setModalMode] = useState<ModalMode>('add');
  const [modalOpen, setModalOpen] = useState(false);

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

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        setSelectedSujetsIds([]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const getSujetsLaboData = () => {
    return getSujetsLabo().then((data) => {
      setResult(data as Result<Sujet>);
      setSujets(data.results);
      setLaboId((data.results[0] as any)?.laboratoire?.id);
      setItemsCountSujets(data.count);
      return data;
    });
  };

  const getProfesseursData = () => {
    return getProfesseurs().then((data) => {
      setLoading(false);
      setResult(data as Result<Professeur>);
      setProfesseurs(data.results);
      setItemsCountProfs(data.count);
      return data;
    });
  };

  const processedSujetData = useMemo(() => {
    const map = new Map<string, Sujet[]>();
    sujets.forEach((sujet) => {
      const key = `${sujet.professeur.nom} ${sujet.professeur.prenom}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(sujet);
    });
    return map;
  }, [sujets]);

  const openAdd = () => {
    setModalMode('add');
    setSujets([]);
    setSelectedProfs([]);
    setProfesseurs([]);
    setProfesseursIds([]);
    setSelectedSujets([]);
    setSelectedSujetsIds([]);
    setForm(emptyForm);
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    Promise.all([getSujetsLaboData(), getProfesseursData()])
      .then(() => {
        setModalOpen(true);
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 1000);
      });
  };

  const openEdit = (c: Commission) => {
    setModalMode('edit');
    setSujets([]);
    setSelectedProfs([]);
    setProfesseurs([]);
    setProfesseursIds([]);
    setForm({
      date: c.dateCommission,
      heure: c.heure,
      lieu: c.lieu,
    });
    setCommission(c);
    setSelectedSujets([...c.sujets]);
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    Promise.all([getSujetsLaboData(), getProfesseursData()])
      .then(() => {
        setModalOpen(true);
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 1000);
      });
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedSujetsIds([]);
  };

  const onSujetSelect = (sujet: Sujet) => {
    setSelectedSujets((prev) => [...prev, sujet]);
    setSelectedSujetsIds((prev) => [...prev, sujet.id]);
  };

  const onSujetDeSelect = (sujet: Sujet) => {
    setSelectedSujetsIds((prev) => prev.filter((id) => id !== sujet.id));
    setSelectedSujets((prev) => prev.filter((s) => s.id !== sujet.id));
  };

  const onProfesseurSelect = (item: Professeur) => {
    setSelectedProfs((prev) => [...prev, item]);
    setProfesseurs((prev) => prev.filter((p) => p.id !== item.id));
  };

  const onProfesseurDeSelect = (item: Professeur) => {
    setProfesseurs((prev) => [...prev, item]);
    setSelectedProfs((prev) => prev.filter((p) => p.id !== item.id));
  };

  const onClickSubmit = () => {
    setSelectedSujetsIds([]);
    const newSujetsIds = [...sujetsIds];
    selectedSujets.forEach((e) => newSujetsIds.push(e.id));
    setSujetsIds(newSujetsIds);

    const newProfesseursIds = [...professeursIds];
    selectedProfs.forEach((e) => newProfesseursIds.push(e.id));
    setProfesseursIds(newProfesseursIds);

    const comm = {
      dateCommission: form.date,
      heure: form.heure,
      lieu: form.lieu,
      professeurs: newProfesseursIds,
      sujets_ids: newSujetsIds,
      labo: laboId,
    };

    addCommission(comm)
      .then((data) => {
        setLoading(false);
        setAlert({ type: 'success', message: 'ajouter avec succès' });
        setCommissions((prev) => [...prev, data as Commission]);
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        setForm(emptyForm);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onClickDelete = (c: Commission) => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    deleteCommission(c)
      .then(() => {
        setLoading(false);
        setCommissions((prev) => prev.filter((x) => x.id !== c.id));
        setAlert({ type: 'success', message: 'supprimer avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error lors de la suppression' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onClickUpdate = () => {
    const newSujetsIds = [...sujetsIds];
    selectedSujets.forEach((e) => newSujetsIds.push(e.id));
    setSujetsIds(newSujetsIds);

    const newProfesseursIds = [...professeursIds];
    selectedProfs.forEach((e) => newProfesseursIds.push(e.id));
    setProfesseursIds(newProfesseursIds);

    const comm = {
      dateCommission: form.date,
      heure: form.heure,
      lieu: form.lieu,
      professeurs: newProfesseursIds,
      sujets_ids: newSujetsIds,
      labo: laboId,
    };

    updateSujet(comm, (commission as Commission).id)
      .then((data) => {
        setLoading(false);
        setAlert({ type: 'success', message: 'modifier avec succès' });
        setCommissions((prev) =>
          prev.map((x) =>
            x.id === (commission as Commission).id ? (data as Commission) : x
          )
        );
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error lors du modification' });
      })
      .finally(() => {
        setForm(emptyForm);
        setTimeout(() => setAlert(undefined), 3000);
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

  const onIndexChangeSujets = (offset: number) => {
    if (loading) return;
    setLoading(true);
    getSujetsLabo(offset)
      .then((d) => {
        setSujets(d.results);
      })
      .finally(() => setLoading(false));
  };

  const onIndexChangeProfs = (offset: number) => {
    if (loading) return;
    setLoading(true);
    getProfesseurs(offset)
      .then((d) => {
        setProfesseurs(d.results);
      })
      .finally(() => setLoading(false));
  };

  const formInvalid =
    !form.date || !form.heure || !form.lieu || form.lieu.length < 2;
  const confirmDisabled =
    formInvalid || selectedSujets.length === 0 || selectedProfs.length === 0;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmDisabled) return;
    setModalOpen(false);
    if (modalMode === 'add') onClickSubmit();
    else onClickUpdate();
  };

  return (
    <div className={styles.root}>
      {alert && <Alert data={alert} />}
      {loading && <Alert data={alert} />}

      <div className="container-fluid mt-3">
        <div className="row mb-3">
          <div className="col-6 m-start">
            <button
              className="btn btn-primary btn-sm"
              type="button"
              onClick={openAdd}
            >
              <i className="bi bi-plus-square-dotted"></i>
              ajouter une commission
            </button>
          </div>
          <div className="col-6 m-start">
            <p className="text-danger">
              Si le sujet choisi n&apos;a pas apparu dans la commission donc
              aucun candidat a postulé à ce sujet
            </p>
          </div>
        </div>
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
                  Heure
                </th>
                <th scope="col" className="w-23">
                  Membres
                </th>
                <th scope="col" className="w-23">
                  Sujets
                </th>
                <th scope="col" className="w-23">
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
                    <ul>
                      {c.participants.map((p) => (
                        <li key={p.id}>
                          {p.nom} {p.prenom}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <ul>
                      {c.sujets.map((s) => (
                        <li key={s.id}>{s.titre}</li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <button
                      className="btn btn-primary me-2 btn-sm my-1"
                      type="button"
                      onClick={() => openEdit(c)}
                    >
                      <i className="bi bi-pencil-square"></i>
                      modifier
                    </button>
                    <button
                      className="btn btn-danger btn-sm my-1"
                      type="button"
                      onClick={() => onClickDelete(c)}
                    >
                      <i className="bi bi-x-lg"></i>
                      supprimer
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

      {modalOpen && (
        <>
          <div
            className="modal fade show"
            tabIndex={-1}
            role="dialog"
            aria-hidden="true"
            style={{ display: 'block' }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div
              className="modal-dialog modal-dialog-centered w-100 modal-xl"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="exampleModalLongTitle">
                    {modalMode === 'add'
                      ? "l'ajout du commission"
                      : 'Modifier commission'}
                  </h5>
                </div>
                <div className="modal-body">
                  <form onSubmit={onSubmit}>
                    <div className="form-group mb-3">
                      <label htmlFor="date" className="mb-3">
                        Date
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        id="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, date: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group mb-3">
                      <label htmlFor="lieu" className="mb-3">
                        Lieu
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="lieu"
                        value={form.lieu}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, lieu: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group mb-3">
                      <label htmlFor="heure" className="mb-3">
                        Heure
                      </label>
                      <input
                        type="time"
                        className="form-control"
                        id="heure"
                        value={form.heure}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, heure: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group mb-3">
                      <label htmlFor="sujets" className="mb-3">
                        Sujets
                      </label>
                      <div className={styles.sujet}>
                        <div className="col-5 border rounded p-2">
                          <h6>Sujets</h6>
                          <div
                            className={`${styles.ex3} mb-2 position-relative`}
                          >
                            {Array.from(processedSujetData.entries()).map(
                              ([key, values]) => (
                                <SujetTree
                                  key={key}
                                  profNom={key}
                                  sujets={values}
                                  selectedSujetsIds={selectedSujetsIds}
                                  onSujetClick={onSujetSelect}
                                />
                              )
                            )}
                          </div>
                          {sujets.length > 0 && (
                            <OffsetPagination
                              itemsCount={itemsCountSujets as number}
                              itemsPerPage={50}
                              onIndexChange={onIndexChangeSujets}
                            />
                          )}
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
                          <h6>Sujets sélectionnés</h6>
                          <div className={styles.ex3}>
                            {selectedSujets.map((o) => (
                              <p
                                key={o.id}
                                onClick={() => onSujetDeSelect(o)}
                                className={styles.op}
                              >
                                {o.titre}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group mb-3">
                      <label htmlFor="sujets" className="mb-3">
                        Professeurs
                      </label>

                      <div className={styles.sujet}>
                        <div className="col-5 border rounded p-2">
                          <h6>Professeurs</h6>
                          <div className={`${styles.ex3} mb-2`}>
                            {professeurs.map((s) => (
                              <p
                                key={s.id}
                                onClick={() => onProfesseurSelect(s)}
                                className={styles.op}
                              >
                                {s.nom} {s.prenom}
                              </p>
                            ))}
                          </div>
                          {professeurs.length > 0 && (
                            <OffsetPagination
                              itemsCount={itemsCountProfs as number}
                              itemsPerPage={50}
                              onIndexChange={onIndexChangeProfs}
                            />
                          )}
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
                          <h6>Membres</h6>
                          <div className={styles.ex3}>
                            {selectedProfs.map((o) => (
                              <p
                                key={o.id}
                                onClick={() => onProfesseurDeSelect(o)}
                                className={styles.op}
                              >
                                {o.nom} {o.prenom}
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
                        onClick={closeModal}
                        type="button"
                      >
                        annuler
                      </button>
                      <button
                        className="btn btn-primary btn-confirmer"
                        type="submit"
                        disabled={confirmDisabled}
                      >
                        confirmer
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
