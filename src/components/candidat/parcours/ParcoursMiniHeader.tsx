'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import swal from 'sweetalert';
import { DiplomeType } from '@/enums/DiplomeType';
import type { Diplome } from '@/models/Diplome';
import { getInfoDiplomes } from '@/services/candidat/candidat-parcours';
import { TypesDiplomes } from '@/services/candidat/candidat';
import { useTranslation } from '@/lib/i18n';

const INCOMPLETE_MESSAGE =
  'votre dossier est incomplet , veuillez completer votre dossier';
const COMPLETE_MESSAGE = 'félicitations votre dossier est complet !';

export function ParcoursMiniHeader({ children }: { children?: ReactNode }) {
  const { t } = useTranslation();
  const pathname = usePathname() || '';

  const [message, setMessage] = useState(INCOMPLETE_MESSAGE);
  const [successParcours, setSuccessParcours] = useState(false);
  const [progressBarvalue, setProgressBarvalue] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getInfoDiplomes()
      .then((res) => {
        if (cancelled) return;
        const diplomes: Diplome[] = res?.results ?? [];

        let bac_1 = false;
        let bac_2 = false;
        let bac_3 = false;
        let bac_5 = false;
        let bac_6 = false;
        let progress = 0;

        diplomes.forEach((x) => {
          switch (x.intitule) {
            case DiplomeType.BAC:
              bac_1 = !bac_1;
              progress = 20;
              break;

            case DiplomeType.DUT ||
              DiplomeType.BTS ||
              DiplomeType.DTS ||
              DiplomeType.DEUG ||
              DiplomeType.DEUST:
              bac_2 = !bac_2;
              progress = 40;
              break;

            case DiplomeType.CI ||
              DiplomeType.MASTER ||
              DiplomeType.MASTER_SPECIALISE ||
              DiplomeType.MASTER_EN_SCIENCE_TECHNIQUE:
              bac_5 = !bac_5;
              progress = 70;
              break;

            case DiplomeType.LICENCE || DiplomeType.LICENCE_PROFESSIONNELLE:
              bac_3 = !bac_3;
              progress = 60;
              break;

            case DiplomeType.DOCTORATE_EN_MEDICINE:
              bac_6 = !bac_6;
              progress = 80;
              break;

            default:
              progress = 0;
              break;
          }
        });

        setProgressBarvalue(progress);

        let success = false;
        let nextMessage = INCOMPLETE_MESSAGE;

        const complete = (condition: boolean) => {
          if (!condition) return;
          success = !success;
          setProgressBarvalue(100);
          nextMessage = COMPLETE_MESSAGE;
          swal({ icon: 'success', text: COMPLETE_MESSAGE } as any);
        };

        complete(bac_1 && bac_6);
        complete(bac_1 && bac_5);
        complete(bac_1 && bac_2 && bac_3 && bac_5);
        complete(bac_1 && bac_3 && bac_5);

        setSuccessParcours(success);
        setMessage(nextMessage);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="container-fluid">
      <div className="progress mb-3 border border-primary">
        <div
          className={`progress-bar ${successParcours ? 'bg-success' : 'bg-primary'}`}
          role="progressbar"
          style={{ width: `${progressBarvalue}%` }}
          aria-valuenow={progressBarvalue}
          aria-valuemin={0}
          aria-valuemax={100}
        ></div>
      </div>

      <div>
        <p>{message}</p>
      </div>

      <nav className="navbar navbar-expand-lg navbar-light bg-light border border-primary">
        <ul className="navbar-nav m-auto">
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle brand-primary text-primary font-weight-bold"
              id="reglements"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Parcours
            </a>
            <ul className="dropdown-menu" aria-labelledby="reglements">
              {TypesDiplomes.map((p) => {
                const href = `/candidat/parcours/${encodeURIComponent(p.value)}`;
                const active = pathname === href;
                return (
                  <li key={p.value}>
                    <Link
                      className={`dropdown-item${active ? ' active' : ''}`}
                      href={href}
                    >
                      {t('candidat.parcours.' + p.name)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        </ul>
      </nav>

      {children}
    </div>
  );
}
