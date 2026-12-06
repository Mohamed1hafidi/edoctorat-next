'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Alert, type AlertData } from '@/components/Alert';
import { useTranslation } from '@/lib/i18n';
import { getNotifications, sendSubjectChosen } from '@/services/candidat/candidat-notifications';
import type { Notification } from '@/models/Notification';
import type { Sujet } from '@/models/Sujet';
import type { Commission } from '@/models/Commission';
import { NotificationType } from '@/enums/NotificationType';

type Resultat = {
  id: number;
  commission: Commission;
  sujet: Sujet;
  type: string;
  selected?: boolean;
};

export default function Notifications() {
  const { t } = useTranslation();

  const [authorized, setAuthorized] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [resultats, setResultats] = useState<Resultat[]>([]);
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    getNotifications()
      .then((res) => {
        setIsFetchingItems(false);
        res.results.forEach((x) => {
          if (
            x.type.toLocaleLowerCase() ===
            NotificationType.res.toLocaleLowerCase()
          ) {
            setResultats((prev) => [...prev, x as Resultat]);
            if ((x as any)['selected']) {
              setAuthorized(false);
            }
          }
          if (
            x.type.toLocaleLowerCase() ===
            NotificationType.com.toLocaleLowerCase()
          ) {
            setNotifications((prev) => [...prev, x]);
          }
        });
      })
      .catch(() => {})
      .finally(() => {});
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const choseSubject = (x: Resultat) => {
    setLoading(true);
    setAlert({
      type: 'loading',
      message: 'loading',
    });
    sendSubjectChosen(x)
      .then(() => {
        setModalOpen(true);
        setLoading(false);
        setAlert({
          type: 'success',
          message: 'cofirmé avec succès',
        });
      })
      .catch(() => {
        setAlert({
          type: 'error',
          message: "error lors de l'ajout",
        });
      })
      .finally(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const openPDF = () => {
    const DATA: any = document.getElementById('htmlData');
    html2canvas(DATA).then((canvas) => {
      const fileWidth = 208;
      const fileHeight = (canvas.height * fileWidth) / canvas.width;
      const FILEURI = canvas.toDataURL('image/png');
      const PDF = new jsPDF('p', 'mm', 'a4');
      const position = 0;
      PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
      PDF.save('angular-demo.pdf');
    });
  };

  return (
    <>
      {alert && <Alert data={alert} />}
      {loading && <Alert data={alert} />}

      <h3 className="text-primary mt-3 border border-bottom border-primary text-center p-3">
        {t('candidat.notifications')}
      </h3>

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
      {!isFetchingItems && (
        <div>
          {notifications.map((n) => (
            <ul className="list-group mt-3" key={n.id}>
              <p className="h5">
                {t('candidat.notifications_details.conseil_1')}
              </p>
              <li className="list-group-item">
                <span className="text-primary fw-bold">
                  date de commission :{' '}
                </span>
                {n?.commission?.dateCommission}
              </li>
              <li className="list-group-item">
                <span className="text-primary fw-bold">sujet : </span>{' '}
                {n?.sujet?.titre}
              </li>
              <li className="list-group-item">
                <span className="text-primary fw-bold">heure : </span>
                {n?.commission?.heure}
              </li>
              <li className="list-group-item">
                <span className="text-primary fw-bold">
                  lieu de commission :{' '}
                </span>{' '}
                {n?.commission?.lieu}
              </li>
            </ul>
          ))}
        </div>
      )}

      <h3 className="text-primary mt-3 border border-bottom border-primary text-center p-3">
        Résultats
      </h3>

      {!isFetchingItems && (
        <div>
          <p className="h5">veuillez choisir un sujet parmi ces sujet(s)</p>
          {resultats.map((x) => (
            <ul className="list-group mt-3" key={x.id}>
              <li className="list-group-item">
                <div className="row">
                  <div className="col col-6">
                    <span className="text-primary fw-bold text-center">
                      Sujet :{' '}
                    </span>{' '}
                    {x.sujet?.titre}
                  </div>
                  <div className="col col-6 d-flex flex-wrap justify-content-between align-items-center">
                    <button
                      className="col-3 btn btn-primary my-1"
                      type="button"
                      disabled={!authorized}
                      onClick={() => choseSubject(x)}
                    >
                      <i className="bi bi-check-circle"></i> confirmer
                    </button>
                    <div className="col-5">
                      {x['selected'] && (
                        <Link
                          href="/candidat/demande_inscription"
                          className="row btn btn-primary my-1 text-wrap"
                        >
                          <i className="bi bi-check-circle"></i>imprimer
                          demande d&apos;inscription
                        </Link>
                      )}
                      {x['selected'] && (
                        <button
                          onClick={() => setModalOpen(true)}
                          className="row btn btn-primary my-1 text-wrap"
                          type="button"
                        >
                          <i className="bi bi-check-circle"></i>constitution du
                          dossier
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          ))}
        </div>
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
                <div className="modal-header">
                  <h5 className="modal-title" id="exampleModalLongTitle">
                    constitution du dossier
                  </h5>
                </div>
                <div className="modal-body">
                  <div>
                    <ul className="list-group mb-3">
                      <li className="list-group-item">
                        {' '}
                        <a
                          href="https://edoctorat.usmba.ac.ma/static/piecesfournir.pdf"
                          target="_blank"
                          rel="noreferrer"
                        >
                          {t('candidat.notifications_details.piece_fournir')}
                        </a>
                      </li>
                      <li className="list-group-item">
                        <a
                          href="https://edoctorat.usmba.ac.ma/static/iltizam.pdf"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Télécharger la déclaration sur l&apos;honneur à
                          légaliser/تحميل التصريح بالشرف{' '}
                        </a>
                      </li>
                      <li className="list-group-item">
                        {' '}
                        <a
                          href="https://edoctorat.usmba.ac.ma/static/recu.pdf"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Reçu / وصل
                        </a>
                      </li>
                      <li className="list-group-item">
                        {' '}
                        <a
                          href="https://edoctorat.usmba.ac.ma/static/demandebourse.pdf"
                          target="_blank"
                          rel="noreferrer"
                        >
                          {' '}
                          Demande de bourse / طلب منحة
                        </a>
                      </li>
                      <li className="list-group-item">
                        {' '}
                        <a
                          href="https://edoctorat.usmba.ac.ma/static/charte.pdf"
                          target="_blank"
                          rel="noreferrer"
                        >
                          {' '}
                          Charte de thèse / ميثاق الاطروحة
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
}
