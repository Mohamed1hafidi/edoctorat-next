'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from '@/lib/i18n';
import { CalendrierType } from '@/enums/CalendrierType';
import type { Calendrier as CalendrierModel } from '@/models/Calendrier';
import { getCalenders } from '@/services/public/calendar';
import styles from './calendrier.module.css';

export function Calendrier() {
  const { t } = useTranslation();
  const [calendarProf, setCalendarProf] = useState<CalendrierModel[]>([]);
  const [calendarDoctorant, setCalendarDoctorant] = useState<CalendrierModel[]>([]);
  const [isFetchingInfo, setIsFetchingInfo] = useState(true);
  const [errorText] = useState<string>();

  useEffect(() => {
    getCalenders()
      .then((data) => {
        setIsFetchingInfo(false);

        const prof: CalendrierModel[] = [];
        const doctorant: CalendrierModel[] = [];

        data.forEach((k) => {
          if (
            k.pour.toLocaleLowerCase() ===
            CalendrierType.Calendar_Prof.toLocaleLowerCase()
          ) {
            prof.push(k);
          }

          if (
            k.pour.toLocaleLowerCase() ===
            CalendrierType.Calendar_Prof_Candidat.toLocaleLowerCase()
          ) {
            doctorant.push(k);
          }
        });

        setCalendarProf(prof);
        setCalendarDoctorant(doctorant);
      })
      .catch(() => {
        setIsFetchingInfo(false);
      });
  }, []);

  return (
    <div className="container-fluid mt-10">
      <div className="row">
        <h3 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 text-start p-3 rounded">
          <i className="bi bi-calendar4-week"></i> {t('home.calendrier.calendrier')}
          {isFetchingInfo && (
            <div>
              <h4 className="mt-3">
                <img src="/assets/images/connexion/loading.webp" width={300} height={100} />
              </h4>
            </div>
          )}
        </h3>

        {!isFetchingInfo && (
          <div className="card col-md-5 col-lg-5 col-sm-12 m-auto">
            <div className="bg-image hover-zoom">
              <img
                className="card-img-top "
                src="/assets/images/home/calendrier/etudiant_calendrier1.jpg"
                alt="Card image cap"
              />
            </div>
            <div className="card-body">
              <h5 className="card-title p-3 border-start border-bottom border-end shadow rounded border-3 border-primary text-color text-center">
                <i className="bi bi-person-workspace"></i>{' '}
                {t('home.calendrier.calendrier-prof')}
              </h5>
            </div>
            {errorText && (
              <h5 className="col-sm-12 col-lg-5 text-white text-center bg-danger m-auto p-3">
                {errorText}
              </h5>
            )}
            {calendarProf.map((b) => (
              <ul key={b.id} className="list-unstyled">
                <li className={`list-group-item text-color ${styles.calendarText}`}>
                  <i className="bi bi-list"></i> {b?.action} de{' '}
                  <span className="text-primary fw-bold">{b?.dateDebut}</span> à{' '}
                  <span className="text-danger fw-bold">{b?.dateFin}</span>
                </li>
              </ul>
            ))}
          </div>
        )}

        {!isFetchingInfo && (
          <div className="card col-md-5 col-lg-5 col-sm-12 m-auto">
            <img className="card-img-top" src="/assets/images/ced/team2.JPG" alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title border-start border-bottom border-end shadow rounded border-3 border-primary p-3 text-color text-center">
                <i className="bi bi-people"></i>{' '}
                {t('home.calendrier.calendrier-doctorant')}
              </h5>
            </div>
            {calendarDoctorant.map((k) => (
              <ul key={k.id} className="list-unstyled">
                <li className={`list-group-item text-color ${styles.calendarText}`}>
                  <i className="bi bi-list fw-bold text-primary"></i> {k.action} de{' '}
                  <span className="text-primary fw-bold">{k.dateDebut}</span> à{' '}
                  <span className="text-danger fw-bold">{k.dateFin}</span>{' '}
                </li>
              </ul>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
