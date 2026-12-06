'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/lib/i18n';
import { useAuth } from '@/lib/auth-context';
import { GoogleSignInButton } from '@/components/GoogleSignInButton';
import styles from './connexion.module.css';

export default function ConnexionPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { loginProfessor } = useAuth();

  const [showLoading, setShowLoading] = useState(false);
  const [showProfAuthError, setShowProfAuthError] = useState(false);

  const loginProf = async (idToken: string) => {
    setShowLoading(true);
    setShowProfAuthError(false);
    try {
      await loginProfessor(idToken);
      router.push('/professeur');
    } catch {
      setShowProfAuthError(true);
    } finally {
      setShowLoading(false);
    }
  };

  return (
    <div className={`my-3 ${styles.root}`}>
      {showLoading && (
        <div className={styles.loadingModal}>
          <div className={styles.modalContent}>
            <h3 className="text-primary">Authentification en cours</h3>
            <p>
              Après vous être connecté avec Google, nous devons vérifier que vous êtes
              un professeur. Veuillez patienter, vous serez bientôt redirigé si tout se
              passe bien.
            </p>
          </div>
        </div>
      )}
      {showProfAuthError && (
        <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3 m-3">
          Un professeur avec le compte Google choisi n'existe pas.
        </h5>
      )}

      <div className="row m-3">
        <div className="col-sm-12 col-lg-6 d-flex justify-content-center align-items-center">
          <div className={`container col-12 ${styles.container}`}>
            <img src="/assets/images/ced/team4.JPG" className="img-fluid img-thumbnail" alt="" />

            <div className={styles.overlay}>
              {' '}
              <h3>
                {t('connexion.equipe')}{' '}
                <span style={{ fontSize: 7 }}>{t('connexion.orientation')}</span>
              </h3>
              <ul className="list-group">
                <li className="list-group-item fw-bold">
                  <a
                    href="https://www.linkedin.com/in/alaeddine-yaden-940405237/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t('connexion.Alae_eddine')}{' '}
                  </a>{' '}
                  <span className="text-color"> ex-USMBA </span>
                </li>
                <li className="list-group-item fw-bold">
                  <a
                    href="https://www.linkedin.com/in/anouar-bakouch-7b4204155/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {' '}
                    {t('connexion.Anouar_bakouch')}{' '}
                  </a>{' '}
                  <span className="text-color">(ENSAM-R) ex-USMBA</span>
                </li>
                <li className="list-group-item fw-bold">
                  {t('connexion.Abdelali_ibriz')}
                  <span className="text-primary"> Directeur du Pôle de digitalisation </span>
                </li>
                <li className="list-group-item fw-bold">
                  <a
                    href="https://www.linkedin.com/in/kelvin-clark-owusu-3b6778194/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t('connexion.Kelvin_Owusu')}{' '}
                  </a>
                  <span className="text-color">(ENSAM-R) ex-USMBA </span>
                </li>
                <li className="list-group-item fw-bold">
                  <a
                    href="https://www.linkedin.com/in/mohammed-akram-ibriz-85030322b/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {' '}
                    {t('connexion.Mohamed_Ibriz')}
                  </a>
                  <span className="text-color">(UVSQ) ex-USMBA </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-sm-12 col-lg-6 d-flex flex-column justify-content-center align-items-between">
          <div className="col m-3">
            <Link className="btn btn-outline-primary" href="/home/candidat/login">
              <i className="bi bi-file-person"></i> {t('connexion.candidat')}
            </Link>
          </div>

          <div className="col m-3">
            <Link className="btn btn-outline-primary" href="/home/scolarite/login">
              <i className="bi bi-file-person"></i> {t('connexion.scolarite')}
            </Link>
          </div>

          <div className="col m-3">
            <GoogleSignInButton onCredential={loginProf} />
          </div>

          <div className="col m-3">
            <button className="btn btn-outline-primary" type="button">
              <i className="bi bi-file-person"></i> {t('connexion.directeur_pole')}
            </button>
          </div>

          <div className="col m-3">
            <button className="btn btn-outline-primary" type="button">
              <i className="bi bi-file-person"></i> {t('connexion.directeur_ced')}
            </button>
          </div>

          <div className="col m-3">
            <GoogleSignInButton onCredential={loginProf} />
          </div>
        </div>
      </div>
    </div>
  );
}
