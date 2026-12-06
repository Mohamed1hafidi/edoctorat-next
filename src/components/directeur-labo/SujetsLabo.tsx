'use client';

import { useEffect, useState } from 'react';
import swal from 'sweetalert';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import type { FormationDoctorale } from '@/models/FormationDoctorale';
import type { Professeur } from '@/models/Professeur';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';
import {
  addSujet,
  deleteSujet,
  getFormationsDoctorales,
  getProfesseurs,
  getSubjects,
  updateSujet,
} from '@/services/directeur-labo/labo-sujet';
import styles from './sujets-labo.module.css';

type SujetForm = {
  titre: string;
  professeurId: any;
  coDirecteurId: any;
  formationDoctoraleId: any;
};

const emptyForm: SujetForm = {
  titre: '',
  professeurId: '',
  coDirecteurId: '',
  formationDoctoraleId: '',
};

type ModalMode = 'add' | 'edit';

export default function SujetsLabo() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [sujets, setSujets] = useState<Sujet[]>([]);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [formations, setFormations] = useState<Result<FormationDoctorale>>();
  const [professors, setProfessors] = useState<Result<Professeur>>();
  const [sujetSearch, setSujetSearch] = useState('');
  const [formationSearch, setFormationSearch] = useState('');

  const [form, setForm] = useState<SujetForm>(emptyForm);
  const [modalMode, setModalMode] = useState<ModalMode>('add');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | undefined>(undefined);

  const getAllSujets = () => {
    getSubjects()
      .then((x) => {
        setSujets(x.results);
        setIsFetchingItems(false);
        setItemsCount(x.count);
        setAlert({ type: 'success', message: 'Bienvenue' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const getFormations = () => {
    getFormationsDoctorales()
      .then((res) => setFormations(res))
      .catch(() => {});
  };

  const getProfs = () => {
    getProfesseurs()
      .then((res) => setProfessors(res))
      .catch(() => {});
  };

  useEffect(() => {
    getAllSujets();
    getFormations();
    getProfs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchSujet = (value: string) => {
    setSujetSearch(value);
    if (value === '') {
      getAllSujets();
      getFormations();
      getProfs();
    } else {
      setSujets((prev) =>
        prev.filter((res) => {
          return res.titre.toLocaleLowerCase().match(value.toLocaleLowerCase());
        })
      );
    }
  };

  const searchFormation = (value: string) => {
    setFormationSearch(value);
    if (value === '') {
      getAllSujets();
      getFormations();
      getProfs();
    } else {
      setSujets((prev) =>
        prev.filter((res) => {
          return res.formationDoctorale.titre
            .toLocaleLowerCase()
            .match(value.toLocaleLowerCase());
        })
      );
    }
  };

  const buildFormData = () => {
    const sujetLabo = new FormData();
    sujetLabo.append('titre', form.titre ?? '');
    sujetLabo.append('professeurId', String(form.professeurId ?? ''));
    sujetLabo.append('coDirecteurId', String(form.coDirecteurId ?? ''));
    sujetLabo.append(
      'formationDoctoraleId',
      String(form.formationDoctoraleId ?? '')
    );
    return sujetLabo;
  };

  const addSujetSubmit = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    addSujet(buildFormData())
      .then((res) => {
        setSujets((prev) => [...prev, res as Sujet]);
        setLoading(false);
        setAlert({ type: 'success', message: 'ajouté avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        setForm(emptyForm);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const update = () => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    const dLaboSujet = { ...form };
    updateSujet(dLaboSujet, editingId as number)
      .then(() => {
        setLoading(false);
        setAlert({ type: 'success', message: 'modifié avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        setForm(emptyForm);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const deleteSujetItem = (sujet: Sujet) => {
    deleteSujet(sujet.id)
      .then(() => {
        setSujets((prev) => prev.filter((s) => s.id !== sujet.id));
        swal({ icon: 'success' } as any);
      })
      .catch(() => {
        setAlert({
          type: 'loading',
          message: 'error lors de la suppression',
        });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const fun = (s: Sujet) => {
    setForm({
      titre: s.titre,
      professeurId: s.professeur.prenom,
      coDirecteurId: s.coDirecteur,
      formationDoctoraleId: s.formationDoctorale,
    });
    setEditingId(s.id);
    setModalMode('edit');
    setModalOpen(true);
  };

  const openAdd = () => {
    setModalMode('add');
    setModalOpen(true);
  };

  const formInvalid =
    !form.titre || !form.professeurId || !form.formationDoctoraleId;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formInvalid) return;
    setModalOpen(false);
    if (modalMode === 'add') addSujetSubmit();
    else update();
  };

  const onIndexChange = (offset: number) => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    getSubjects(offset)
      .then((d) => {
        setSujets(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <div className={styles.root}>
      <div className="container-fluid mt-3">
        <div className="row mb-3">
          <div className="col-6 m-start">
            <button
              className="btn btn-primary btn-sm"
              type="button"
              onClick={openAdd}
            >
              <i className="bi bi-plus-square-dotted"></i>
              ajouter un sujet
            </button>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center my-3">
          <div className="col-3">
            <input
              className="form-control"
              type="text"
              name=""
              value={sujetSearch}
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
              value={formationSearch}
              onChange={(e) => searchFormation(e.target.value)}
              pattern="[0-9]*(\.[0-9]+)?"
              placeholder="par formation doctorale"
            />
          </div>
        </div>
        {alert && <Alert data={alert} />}
        <div className="table-responsive">
          <table className="table table-align-middle">
            <thead>
              <tr className="table-primary">
                <th scope="col" className="w-7">
                  Titre
                </th>
                <th scope="col" className="w-23">
                  Directeur
                </th>
                <th scope="col" className="w-7">
                  co-directeur
                </th>
                <th scope="col" className="w-29">
                  Formation Doctorale
                </th>
                <th scope="col" className="w-17">
                  action
                </th>
              </tr>
            </thead>
            <tbody>
              {sujets.map((s) => (
                <tr key={s.id}>
                  <td>{s?.titre}</td>
                  <td>
                    {s?.professeur?.prenom} {s?.professeur?.nom}
                  </td>
                  <td>
                    {s?.coDirecteur?.nom} {s?.coDirecteur?.prenom}
                  </td>
                  <td>{s?.formationDoctorale?.titre}</td>
                  <td className="d-flex flex-wrap justify-content-between align-items-center">
                    <button
                      className="btn btn-primary btn-sm my-1"
                      type="button"
                      onClick={() => fun(s)}
                    >
                      <i className="bi bi-pencil-square"></i>
                      modifier
                    </button>
                    <button
                      className="btn btn-danger btn-sm my-1"
                      type="button"
                      onClick={() => deleteSujetItem(s)}
                    >
                      <i className="bi bi-x-lg"></i>
                      supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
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
        </div>
      </div>

      {sujets.length > 0 && (
        <OffsetPagination
          itemsCount={itemsCount as number}
          itemsPerPage={50}
          onIndexChange={onIndexChange}
        />
      )}

      {modalOpen && (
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
              className="modal-dialog modal-dialog-centered w-100"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-body">
                  <form onSubmit={onSubmit}>
                    <div className="form-group mb-3">
                      <label htmlFor="my-textarea" className="mb-3">
                        Titre | Axe
                      </label>
                      <textarea
                        maxLength={512}
                        placeholder="Max. 512 caractères"
                        id="my-textarea"
                        className="form-control"
                        name=""
                        rows={modalMode === 'add' ? 7 : 3}
                        value={form.titre}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, titre: e.target.value }))
                        }
                      ></textarea>
                    </div>

                    <div className="form-group mb-3">
                      <label htmlFor="my-select" className="mb-3">
                        Directeur
                      </label>

                      <select
                        id="my-select"
                        className="form-select"
                        value={form.professeurId}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            professeurId: e.target.value,
                          }))
                        }
                      >
                        {(professors?.results ?? []).map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.prenom} {p.nom}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group mb-3">
                      <label htmlFor="my-select" className="mb-3">
                        co-directeur
                      </label>

                      <select
                        id="my-select"
                        className="form-select"
                        value={form.coDirecteurId}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            coDirecteurId: e.target.value,
                          }))
                        }
                      >
                        {(professors?.results ?? []).map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.prenom} {p.nom}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="my-select" className="mb-3">
                        Formations Doctorale
                      </label>
                      <select
                        id="my-select"
                        className="form-select"
                        value={form.formationDoctoraleId}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            formationDoctoraleId: e.target.value,
                          }))
                        }
                      >
                        {(formations?.results ?? []).map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.titre}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="modal-footer">
                      <button
                        className="btn btn-secondary"
                        data-dismiss="modal"
                        onClick={() => setModalOpen(false)}
                        type="reset"
                      >
                        annuler
                      </button>
                      <button
                        className="btn btn-primary btn-confirmer"
                        type="submit"
                        disabled={formInvalid}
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
