'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/lib/i18n';
import { useAuth } from '@/lib/auth-context';

export default function ScolariteLoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { loginScolarite } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showLoading, setShowLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorText, setErrorText] = useState('');

  const formValid = username.length > 0 && password.length > 0;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValid) return;
    setShowLoading(true);
    try {
      await loginScolarite(username, password);
      setShowError(false);
      router.push('/scolarite');
    } catch (err) {
      setShowError(true);
      setErrorText(String(err));
    } finally {
      setShowLoading(false);
    }
  };

  return (
    <>
      {showError && (
        <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
          {errorText}
        </h5>
      )}

      <form onSubmit={onSubmit}>
        <div className="container-fluid">
          <div className="col-sm-12 col-lg-5 m-auto form-group mt-3">
            <label className="form-label font-weight-bold fs-3" htmlFor="username">
              <i className="bi bi-envelope"></i> {t('auth.login.nom_utilisateur')}
            </label>
            <input
              className="form-control"
              id="username"
              type="username"
              name="username"
              placeholder={` ${t('auth.login.nom_utilisateur')}`}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
          </div>
        </div>
      </form>
    </>
  );
}
