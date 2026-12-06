'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/lib/i18n';
import { useAuth } from '@/lib/auth-context';
import { environment } from '@/lib/environment';
import type UserInfo from '@/models/UserInfo';
import { getConfigInfo } from '@/services/candidat/candidat';
import { getNotifications } from '@/services/candidat/candidat-notifications';
import styles from './side-compte.module.css';

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SideCompte() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const pathname = usePathname() || '';

  const [candidatInfo, setCandidatInfo] = useState<UserInfo | undefined>();
  const [nbrNotifications, setNbrNotifications] = useState(0);

  useEffect(() => {
    setCandidatInfo(user);
  }, [user]);

  useEffect(() => {
    getConfigInfo()
      .then((res) => {
        const actualDate = new Date().toJSON().slice(0, 10).replace(/-/g, '/');
        const dateDebut: any = res.date_debut_postuler_sujet_candidat;
        const dateFin: any = res.date_fin_postuler_sujet_candidat;
        let disablePostuler = false;
        if (actualDate > dateFin) {
          disablePostuler = !disablePostuler;
        }
        if (actualDate < dateDebut) {
          void disablePostuler;
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    getNotifications()
      .then((res) => {
        setNbrNotifications(res.results.length);
      })
      .catch(() => {})
      .finally(() => {});
  }, []);

  const photo =
    candidatInfo?.pathPhoto &&
    candidatInfo.pathPhoto.indexOf(environment.API_URL) <= -1
      ? `${environment.API_URL}${candidatInfo.pathPhoto}`
      : candidatInfo?.pathPhoto;

  const links = [
    {
      href: '/candidat/info_personnels',
      icon: 'bi bi-person-workspace',
      label: t('candidat.informations_personnels'),
    },
    {
      href: '/candidat/parcours',
      icon: 'bi bi-person-rolodex',
      label: t('candidat.parcours.parcours'),
    },
    {
      href: '/candidat/postuler',
      icon: 'bi bi-bar-chart-steps',
      label: t('candidat.postuler'),
    },
    {
      href: '/candidat/notifications',
      icon: 'bi bi-bell',
      label: t('candidat.notifications'),
      badge: nbrNotifications,
    },
  ];

  return (
    <div className={`col col-sm-6 col-lg-3 ${styles.root}`}>
      <div className="card w-100">
        <div className="card-header">
          <img
            className="img-fluid"
            src={photo ? photo : '/assets/images/unknown_pic.jpg'}
            alt="image candidat"
          />
        </div>
        <div className="card-body">
          <h5 className="card-title text-center">
            {candidatInfo?.prenom} {candidatInfo?.nom}{' '}
          </h5>
          <p className="card-text text-center text-primary">
            {candidatInfo?.email}
          </p>
        </div>
        <ul className="list-group list-group-flush">
          {links.map((link) => (
            <li className="list-group-item" key={link.href}>
              <Link
                href={link.href}
                className={`nav-link btn btn-primary text-light ${
                  isActive(pathname, link.href) ? '_active' : ''
                }`}
              >
                <i className={link.icon}></i> {link.label}{' '}
                {link.badge && link.badge > 0 ? (
                  <span className="bg-danger text-light p-1 rounded">
                    {' '}
                    {link.badge}{' '}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
