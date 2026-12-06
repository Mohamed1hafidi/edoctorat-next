'use client';

import { useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import {
  publierListeAttente,
  publierListePrincipale,
  publierSujet,
} from '@/services/directeur-pole/pole-communiquer';
import styles from './pole-communiquer.module.css';

export default function PoleCommuniquer() {
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);

  const publish = (action: () => Promise<any>) => {
    setAlert({ type: 'loading', message: 'loading' });
    action()
      .then(() => {
        setAlert({ type: 'success', message: 'publier avec succès' });
      })
      .catch(() => {
        setAlert({ type: 'error', message: 'error' });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const onPublierSujet = () => publish(publierSujet);
  const onPublierListePrincipale = () => publish(publierListePrincipale);
  const onPublierListeAttente = () => publish(publierListeAttente);
  const preventSubmit = (e: React.FormEvent) => e.preventDefault();

  return (
    <div className={styles.root}>
      {alert && <Alert data={alert} />}
      <div className="container col-lg-12" style={{ marginTop: 30 }}>
        <div className="accordion" id="accordionExample">
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingOne">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Sujets
              </button>
            </h2>
            <div
              id="collapseOne"
              className="accordion-collapse collapse show"
              aria-labelledby="headingOne"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                <form className="row g-3" onSubmit={preventSubmit}>
                  <div className="col-md-4">
                    <h5>Sujets</h5>
                  </div>
                  <div className="col-md-4">
                    <div className="form-check form-switch">
                      <label
                        className="form-check-label me-2"
                        htmlFor="flexSwitchCheckDefault"
                      >
                        Publier
                      </label>
                      <button
                        className="btn btn-primary btn-confirmer"
                        type="button"
                        onClick={onPublierSujet}
                      >
                        confirmer
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingTwo">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
                aria-expanded="false"
                aria-controls="collapseTwo"
              >
                Liste Principale
              </button>
            </h2>
            <div
              id="collapseTwo"
              className="accordion-collapse collapse"
              aria-labelledby="headingTwo"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                <form className="row g-3" onSubmit={preventSubmit}>
                  <div className="col-md-4">
                    <h5>Liste Principale</h5>
                  </div>
                  <div className="col-md-4">
                    <a
                      href="/candidat/listes_principales"
                      style={{ fontSize: 19, textDecoration: 'none' }}
                      download
                    >
                      <i className="fas fa-download"></i>Télécharger
                    </a>
                  </div>
                  <div className="col-md-4">
                    <div className="form-check form-switch">
                      <label
                        className="form-check-label me-2"
                        htmlFor="flexSwitchCheckChecked"
                      >
                        Publier
                      </label>
                      <button
                        className="btn btn-primary btn-confirmer"
                        type="submit"
                        onClick={onPublierListePrincipale}
                      >
                        confirmer
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingThree">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseThree"
                aria-expanded="false"
                aria-controls="collapseThree"
              >
                Liste D&apos;attente
              </button>
            </h2>
            <div
              id="collapseThree"
              className="accordion-collapse collapse"
              aria-labelledby="headingThree"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                <form className="row g-3" onSubmit={preventSubmit}>
                  <div className="col-md-4">
                    <h5>Liste D&apos;attente</h5>
                  </div>
                  <div className="col-md-4">
                    <a
                      href="/candidat/listes_attentes"
                      style={{ fontSize: 19, textDecoration: 'none' }}
                      download
                    >
                      <i className="fas fa-download"></i> Télécharger
                    </a>
                  </div>
                  <div className="col-md-4">
                    <div className="form-check form-switch">
                      <label
                        className="form-check-label me-2"
                        htmlFor="flexSwitchCheckChecked"
                      >
                        Publier
                      </label>
                      <button
                        className="btn btn-primary btn-confirmer"
                        type="submit"
                        onClick={onPublierListeAttente}
                      >
                        confirmer
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
