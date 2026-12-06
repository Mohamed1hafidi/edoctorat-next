'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import type { FormationDoctorale } from '@/models/FormationDoctorale';
import type { Professeur } from '@/models/Professeur';
import type Result from '@/models/Result';
import type { Sujet } from '@/models/Sujet';
import {
  addSujet,
  deleteSujet,
  getFormationDoctorales,
  getProfesseurs,
  getSujets,
  updateSujet,
} from '@/services/professeur/operations';
import styles from './prof-sujet.module.css';

type SujetForm = {
  titre: string;
  description: string;
  coDirecteur: string;
  formationDoctorale: string;
};

const emptyForm: SujetForm = {
  titre: '',
  description: '',
  coDirecteur: '',
  formationDoctorale: '',
};

export default function ProfSujet() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [sujets, setSujets] = useState<Sujet[]>([]);
  const [professeurs, setProfesseurs] = useState<Professeur[]>([]);
  const [formationDoctorales, setFormationDoctorales] = useState<
    FormationDoctorale[]
  >([]);

  const [form, setForm] = useState<SujetForm>(emptyForm);
  const [editing, setEditing] = useState<Sujet | undefined>(undefined);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [modalOpen, setModalOpen] = useState(false);

  const loadFormationDoctorales = () => {
    return getFormationDoctorales().then((data) => {
      const result = data as Result<FormationDoctorale>;
      setFormationDoctorales(result.results);
      return data;
    });
  };

  const loadProfesseurs = () => {
    return getProfesseurs().then((data) => {
      const result = data as Result<Professeur>;
      setProfesseurs(result.results);
      return data;
    });
  };

  const loadSujets = () => {
    return getSujets().then((data) => {
      const result = data as Result<Sujet>;
      setSujets(result.results);
      return data;
    });
  };

  useEffect(() => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    Promise.all([
      loadFormationDoctorales(),
      loadProfesseurs(),
      loadSujets(),
    ])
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
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const openAdd = () => {
    setModalMode('add');
    setEditing(undefined);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const fun = (s: Sujet) => {
    setEditing(s);
    setModalMode('edit');
    setForm({
      titre: s.titre,
      description: s.description,
      coDirecteur: '',
      formationDoctorale: '',
    });
    setModalOpen(true);
  };

  const titreValid = form.titre.length >= 2;
  const descriptionValid = form.description.length >= 2;
  const formationValid = form.formationDoctorale !== '';
  const formInvalid = !titreValid || !descriptionValid || !formationValid;

  const buildSujet = () => {
    const formationDoctoraleId =
      modalMode === 'add'
        ? Number(form.formationDoctorale)
        : form.formationDoctorale;
    const sujet: any = {
      formationDoctoraleId,
      titre: form.titre,
      description: form.description,
    };
    if (form.coDirecteur !== '') {
      sujet['coDirecteurId'] = form.coDirecteur;
    }
    return sujet;
  };

  const onClickSubmit = () => {
    setModalOpen(false);
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    addSujet(buildSujet())
      .then((data) => {
        setLoading(false);
        setAlert({ type: 'success', message: 'ajouter avec succès' });
        setSujets((prev) => [...prev, data as Sujet]);
      })
      .catch(() => {
        setAlert({ type: 'error', message: "error lors de l'ajout" });
      })
      .finally(() => {
        setForm(emptyForm);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onClickDelete = (s: Sujet) => {
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    deleteSujet(s)
      .then(() => {
        setLoading(false);
        setSujets((prev) => prev.filter((x) => x.id !== s.id));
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
    if (!editing) return;
    setModalOpen(false);
    setLoading(true);
    setAlert({ type: 'loading', message: 'loading' });
    updateSujet(buildSujet(), editing.id)
      .then((data) => {
        setLoading(false);
        setSujets((prev) =>
          prev.map((s) => (s.id === editing.id ? (data as Sujet) : s))
        );
        setAlert({ type: 'success', message: 'modifier avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error lors de la modification' });
      })
      .finally(() => {
        setForm(emptyForm);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formInvalid) return;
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
              ajouter un sujet
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-align-middle table-sm">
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
                <th scope="col" className="23">
                  action
                </th>
              </tr>
            </thead>
            <tbody>
              {sujets.map((s) => (
                <tr key={s.id}>
                  <td>{s.titre}</td>
                  <td>{s?.description}</td>
                  <td>
                    {s.coDirecteur?.nom} {s.coDirecteur?.prenom}
                  </td>
                  <td>{s.formationDoctorale?.titre}</td>
                  <td>
                    <button
                      className="btn btn-primary me-2 btn-sm my-1"
                      type="button"
                      onClick={() => fun(s)}
                    >
                      <i className="bi bi-pencil-square"></i>
                      modifier
                    </button>
                    <button
                      className="btn btn-danger btn-sm my-1"
                      type="button"
                      onClick={() => onClickDelete(s)}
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
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <div
              className="modal-dialog modal-dialog-centered w-100"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="exampleModalLongTitle">
                    {modalMode === 'add'
                      ? "l'ajout du sujet"
                      : 'Modifier du sujet'}
                  </h5>
                </div>
                <div className="modal-body">
                  <form onSubmit={onSubmit}>
                    <div className="form-group mb-3">
                      <label htmlFor="my-textarea" className="mb-3">
                        Titre
                      </label>
                      <textarea
                        maxLength={512}
                        placeholder="Max. 512 caractères"
                        id="my-textarea"
                        className="form-control"
                        name=""
                        rows={3}
                        value={form.titre}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, titre: e.target.value }))
                        }
                      ></textarea>
                    </div>

                    <div className="form-group mb-3">
                      <label htmlFor="my-textarea" className="mb-3">
                        Description
                      </label>
                      <textarea
                        maxLength={512}
                        placeholder="Max. 2048 caractères"
                        id="my-textarea"
                        className="form-control"
                        name=""
                        rows={3}
                        value={form.description}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, description: e.target.value }))
                        }
                      ></textarea>
                    </div>

                    <div className="form-group mb-3">
                      <label htmlFor="my-select" className="mb-3">
                        co-directeur
                      </label>

                      <select
                        id="my-select"
                        className="form-select"
                        name=""
                        value={form.coDirecteur}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            coDirecteur: e.target.value,
                          }))
                        }
                      >
                        {professeurs.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.nom} {p.prenom}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="my-select" className="mb-3">
                        Formation Doctorale
                      </label>

                      <select
                        id="my-select"
                        className="form-select"
                        name=""
                        value={form.formationDoctorale}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            formationDoctorale: e.target.value,
                          }))
                        }
                      >
                        {formationDoctorales.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.titre}
                          </option>
                        ))}
                      </select>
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
