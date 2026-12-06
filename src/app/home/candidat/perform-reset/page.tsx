'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type PreRegistration from '@/models/PreRegistration';
import { verifyToken } from '@/services/public/register';
import { resetPassword } from '@/services/public/password-recovery';

export default function PerformResetPage() {
  const [isVerifyingToken, setIsVerifyingToken] = useState(true);
  const [tokenError, setTokenError] = useState(false);
  const [data, setData] = useState<PreRegistration | undefined>(undefined);
  const [requesting, setRequesting] = useState(false);
  const [token, setToken] = useState<string | undefined>(undefined);
  const [requestSuccessful, setRequestSuccessful] = useState<boolean | undefined>(undefined);

  const [pwd, setPwd] = useState('');
  const [confPwd, setConfPwd] = useState('');
  const [confTouched, setConfTouched] = useState(false);

  useEffect(() => {
    const urlToken = new URLSearchParams(window.location.search).get('token');
    if (!urlToken) {
      setTokenError(true);
      setIsVerifyingToken(false);
      return;
    }

    let cancelled = false;
    verifyToken(urlToken)
      .then((verified) => {
        if (cancelled) return;
        setData(verified);
        setToken(urlToken);
      })
      .catch(() => {
        if (cancelled) return;
        setTokenError(true);
        setIsVerifyingToken(false);
      })
      .finally(() => {
        if (!cancelled) setIsVerifyingToken(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const passwordsMatch = pwd === confPwd;
  const formValid = pwd.length > 0 && confPwd.length > 0 && passwordsMatch;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValid || !token) return;
    setRequesting(true);
    const success = await resetPassword(pwd, token);
    if (success) {
      setRequestSuccessful(true);
      setRequesting(false);
      return;
    }
    setRequestSuccessful(false);
    setRequesting(false);
  };

  return (
    <>
      {isVerifyingToken && (
        <div className="mt-4">
          <div className="col-7 text-center m-auto p-3">
            <h5 className="text-primary">S'il vous plaît, attendez.</h5>
            <h4>
              <img src="/assets/images/connexion/loading.webp" width={300} height={100} />
            </h4>
          </div>
        </div>
      )}

      {tokenError && (
        <div className="col-7 text-center m-auto mt-4">
          <h4 className="text-light bg-danger p-3">
            Nous n'avons pas pu traiter votre demande. Mauvaise information reçue.
          </h4>
        </div>
      )}

      {!isVerifyingToken && !tokenError && data && requestSuccessful === undefined && (
        <div className="mt-4 card mx-4">
          <div className="card-body">
            <h5 className="card-title">
              Salut {data.nom} {data.prenom}!,
            </h5>
            <p>Procédez à la réinitialisation de votre mot de passe</p>
            <form onSubmit={onSubmit}>
              <input
                className="form-control"
                type="password"
                name="pwd"
                placeholder="Mot de passe"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
              />
              <input
                type="password"
                name="confPwd"
                placeholder="Confirmer votre mot de passe"
                className="form-control mt-2"
                value={confPwd}
                onChange={(e) => {
                  setConfPwd(e.target.value);
                  setConfTouched(true);
                }}
              />
              {!passwordsMatch && confTouched && (
                <p className="text-danger">Les mots de passe ne correspondent pas</p>
              )}
              {!requesting && (
                <button className="btn btn-primary mt-2" disabled={!formValid}>
                  Procéder
                </button>
              )}
              {requesting && (
                <h4>
                  <img
                    src="/assets/images/connexion/loading.webp"
                    width={300}
                    height={100}
                  />
                </h4>
              )}
            </form>
          </div>
        </div>
      )}

      {requestSuccessful === true && (
        <div className="card m-4">
          <div className="card-body">
            <h5 className="card-title text-primary">
              Mot de passe réinitialisé avec succès.
            </h5>
            <Link className="btn btn-primary" href="/home/candidat/login">
              Revenir vers se connecter
            </Link>
          </div>
        </div>
      )}

      {requestSuccessful === false && (
        <div className="card m-4">
          <div className="card-body">
            <h5 className="card-title text-danger">
              La réinitialisation du mot de passe n'a pas abouti.
            </h5>
            <p>Une erreur inconnue s'est produite, veuillez réessayer plus tard.</p>
          </div>
        </div>
      )}
    </>
  );
}
