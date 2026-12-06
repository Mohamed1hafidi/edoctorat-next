'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import { useAuth } from '@/lib/auth-context';
import { useState } from 'react';
import styles from './candidat-login.module.css';

export default function CandidatLoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { loginCandidat } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showLoading, setShowLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorText, setErrorText] = useState('');

  const emailValid = email.length > 0 && /\S+@\S+\.\S+/.test(email);
  const formValid = emailValid && password.length > 0;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValid) return;
    setShowLoading(true);
    try {
      await loginCandidat(email, password);
      setShowError(false);
      router.push('/candidat');
    } catch (err) {
      setShowError(true);
      setErrorText(String(err));
    } finally {
      setShowLoading(false);
    }
  };

  return (
    <div className={styles.root}>
      {showError && (
        <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
          {errorText}
        </h5>
      )}

      <form onSubmit={onSubmit}>
        <div className="container-fluid">
          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3">
            <label className="form-label font-weight-bold fs-3" htmlFor="email">
              <i className="bi bi-envelope"></i> {t('auth.login.email')}
            </label>
            <input
              className="form-control"
              id="email"
              type="email"
              name="email"
              placeholder={` ${t('auth.login.email')}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3">
            <label className="form-label font-weight-bold fs-3" htmlFor="password">
              <i className="bi bi-key"></i> {t('auth.login.mot_de_passe')}
            </label>

            <input
              className="form-control mb-3"
              id="password"
              type="password"
              name="password"
              placeholder={` ${t('auth.login.mot_de_passe')}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {!showLoading && (
              <input
                className="btn btn-outline-primary"
                type="submit"
                disabled={!formValid}
                value={t('auth.login.login')}
              />
            )}
          </div>

          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3">
            {showLoading && (
              <h4>
                <img src="/assets/images/connexion/loading.webp" width={300} height={100} />
              </h4>
            )}
            <div className="my-3 d-flex justify-content-between align-items-center">
              <div>
                <Link className="my-3 btn btn-primary" href="/home/candidat/pre-register">
                  <i className="bi bi-box-arrow-right"></i> {t('auth.login.inscription')}
                </Link>
              </div>
              <div>
                <Link className="my-3 btn btn-primary" href="/home/candidat/recover_password">
                  récupérer mon mot de passe
                </Link>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
