'use client';

import { useEffect, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import type { Calendrier } from '@/models/Calendrier';
import {
  fetchCalendrier,
  updateCalendrier,
} from '@/services/directeur-pole/pole-calendrier';
import styles from './pole-calendrier.module.css';

export default function PoleCalendrier() {
  const [alertData, setAlertData] = useState<AlertData | undefined>({
    message: "S'il vous plaît, attendez",
    type: 'loading',
  });
  const [calendrierData, setCalendrierData] = useState<
    Calendrier[] | undefined
  >(undefined);

  useEffect(() => {
    fetchCalendrier()
      .then((data) => {
        setCalendrierData(data);
        setAlertData(undefined);
      })
      .catch(() => {
        setAlertData({
          message: 'Erreur lors de la récupération des données',
          type: 'error',
        });
      })
      .finally(() => setTimeout(() => setAlertData(undefined), 3000));
  }, []);

  const onConfirmerClicked = (calendrierId: number) => {
    const dateDebut = document.getElementById(
      `date-debut-${calendrierId}`
    ) as HTMLInputElement;
    const dateFin = document.getElementById(
      `date-fin-${calendrierId}`
    ) as HTMLInputElement;
    setAlertData({
      message: 'Traitement de la mise à jour du calendrier',
      type: 'loading',
    });
    updateCalendrier(calendrierId, dateDebut.value, dateFin.value)
      .then(() =>
        setAlertData({ message: 'Mis à jour avec succès', type: 'success' })
      )
      .catch(() =>
        setAlertData({ message: 'Mis à jour avec succès', type: 'error' })
      )
      .finally(() =>
        setTimeout(() => {
          setAlertData(undefined);
        }, 3000)
      );
  };

  return (
    <div className={styles.root}>
      <Alert data={alertData} />
      <div className="container col-lg-12" style={{ marginTop: 30 }}>
        {calendrierData?.map((c) => (
          <div
            className="accordion"
            id="accordionPanelsStayOpenExample"
            key={c.id}
          >
            <div className="accordion-item">
              <h2 className="accordion-header" id={String(c.id)}>
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#panelsStayOpen-${c.id}`}
                  aria-expanded="false"
                  aria-controls={`panelsStayOpen-${c.id}`}
                >
                  {c.action}:
                </button>
              </h2>
              <div
                id={`panelsStayOpen-${c.id}`}
                className="accordion-collapse collapse"
                aria-labelledby="panelsStayOpen-headingOne"
              >
                <div className="accordion-body">
                  <form
                    data-id-prof="$ prof.idProfesseur "
                    data-id-calendrier="1"
                    className="row g-3 calendrier-form"
                  >
                    <div className="col-auto">
                      <input
                        type="text"
                        readOnly
                        className="form-control-plaintext"
                        id="d1"
                        value="De"
                      />
                    </div>
                    <div className="col-auto">
                      <input
                        type="date"
                        name="dateDebut"
                        id={`date-debut-${c.id}`}
                        className="form-control"
                        defaultValue={c.dateDebut}
                        required
                      />
                    </div>
                    <div className="col-auto">
                      <input
                        type="text"
                        readOnly
                        className="form-control-plaintext"
                        id="a1"
                        value="À"
                      />
                    </div>
                    <div className="col-auto">
                      <input
                        type="date"
                        name="dateFin"
                        id={`date-fin-${c.id}`}
                        className="form-control"
                        defaultValue={c.dateFin}
                        required
                      />
                    </div>
                    <div className="col-auto">
                      <button
                        onClick={() => onConfirmerClicked(c.id)}
                        className="btn btn-primary mb-3"
                        type="button"
                      >
                        Confirmer
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
