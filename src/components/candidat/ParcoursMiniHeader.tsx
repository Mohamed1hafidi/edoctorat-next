'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import swal from 'sweetalert';
import { useTranslation } from '@/lib/i18n';
import { TypesDiplomes } from '@/services/candidat/candidat';
import { getInfoDiplomes } from '@/services/candidat/candidat-parcours';
import { DiplomeType } from '@/enums/DiplomeType';
import type { Diplome } from '@/models/Diplome';

export default function ParcoursMiniHeader({
  children,
}: {
  children?: React.ReactNode;
}) {
  const { t } = useTranslation();
  const pathname = usePathname() || '';
  const decodedPath = decodeURIComponent(pathname);

  const [parcours] = useState(TypesDiplomes);
  const [message, setMessage] = useState(
    'votre dossier est incomplet , veuillez completer votre dossier'
  );
  const [diplomes, setDiplomes] = useState<Diplome[]>([]);
  const [OtherDiplomes] = useState(false);
  const [bac_1, setBac_1] = useState(false);
  const [bac_2, setBac_2] = useState(false);
  const [bac_3, setBac_3] = useState(false);
  const [bac_5, setBac_5] = useState(false);
  const [bac_6, setBac_6] = useState(false);
  const [progressBarvalue, setProgressBarvalue] = useState(0);
  const [SuccessParcours, setSuccessParcours] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    getInfoDiplomes().then((res) => {
      setDiplomes(res.results);

      let b1 = false;
      let b2 = false;
      let b3 = false;
      let b5 = false;
      let b6 = false;
      let progress = 0;

      res.results.forEach((x) => {
        switch (x.intitule) {
          case DiplomeType.BAC:
            b1 = !b1;
            progress = 20;
            break;

          case DiplomeType.DUT ||
            DiplomeType.BTS ||
            DiplomeType.DTS ||
            DiplomeType.DEUG ||
            DiplomeType.DEUST:
            b2 = !b2;
            progress = 40;
            break;

          case DiplomeType.CI ||
            DiplomeType.MASTER ||
            DiplomeType.MASTER_SPECIALISE ||
            DiplomeType.MASTER_EN_SCIENCE_TECHNIQUE:
            b5 = !b5;
            progress = 70;
            break;

          case DiplomeType.LICENCE || DiplomeType.LICENCE_PROFESSIONNELLE:
            b3 = !b3;
            progress = 60;
            break;

          case DiplomeType.DOCTORATE_EN_MEDICINE:
            b6 = !b6;
            progress = 80;
            break;

          default:
            progress = 0;
            break;
        }
      });

      let success = false;
      let msg = message;

      if (b1 && b6) {
        success = !success;
        progress = 100;
        msg = 'félicitations votre dossier est complet !';
        swal({
          icon: 'success',
          text: msg,
        });
      }

      if (b1 && b5) {
        success = !success;
        progress = 100;
        msg = 'félicitations votre dossier est complet !';
        swal({
          icon: 'success',
          text: msg,
        });
      }

      if (b1 && b2 && b3 && b5) {
        success = !success;
        progress = 100;
        msg = 'félicitations votre dossier est complet !';
        swal({
          icon: 'success',
          text: msg,
        });
      }

      if (b1 && b3 && b5) {
        success = !success;
        progress = 100;
        msg = 'félicitations votre dossier est complet !';
        swal({
          icon: 'success',
          text: msg,
        });
      }

      setBac_1(b1);
      setBac_2(b2);
      setBac_3(b3);
      setBac_5(b5);
      setBac_6(b6);
      setProgressBarvalue(progress);
      setSuccessParcours(success);
      setMessage(msg);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [open]);

  const isParcours = pathname.startsWith('/candidat/parcours');

  return (
    <div className="container-fluid">
      <div className="progress mb-3 border border-primary">
        <div
          className={`progress-bar ${
            SuccessParcours ? 'bg-success' : 'bg-primary'
          }`}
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
          <li className="nav-item dropdown" ref={dropdownRef}>
            <a
              className={`nav-link dropdown-toggle brand-primary text-primary font-weight-bold ${
                isParcours ? '_active' : ''
              }`}
              id="reglements"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded={open}
              onClick={(e) => {
                e.preventDefault();
                setOpen((v) => !v);
              }}
            >
              Parcours
            </a>
            <ul
              className={`dropdown-menu ${open ? 'show' : ''}`}
              aria-labelledby="reglements"
            >
              <li>
                {parcours.map((p) => {
                  const href = `/candidat/parcours/${encodeURIComponent(
                    p.value
                  )}`;
                  const active = decodedPath === decodeURIComponent(href);
                  return (
                    <Link
                      className={`dropdown-item ${active ? 'active' : ''}`}
                      href={href}
                      key={p.value}
                      onClick={() => setOpen(false)}
                    >
                      {t('candidat.parcours.' + p.name)}
                    </Link>
                  );
                })}
              </li>
            </ul>
          </li>
        </ul>
      </nav>
      {children}
    </div>
  );
}
