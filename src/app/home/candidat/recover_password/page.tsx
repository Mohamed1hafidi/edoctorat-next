'use client';

import { useState } from 'react';
import Link from 'next/link';
import { requestPasswordReset } from '@/services/public/password-recovery';

export default function RecoverPasswordPage() {
  const [email, setEmail] = useState('');
  const [requesting, setRequesting] = useState(false);
  const [requestSuccessful, setRequestSuccessful] = useState<boolean | undefined>(undefined);

  const formValid = email.length > 0 && /\S+@\S+\.\S+/.test(email);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValid) return;
    setRequesting(true);
    const successful = await requestPasswordReset(email);
    if (successful) {
      setRequestSuccessful(true);
      setRequesting(false);
      return;
    }
    setRequestSuccessful(false);
    setRequesting(false);
  };

  return (
    <div className="container padding-bottom-3x mb-2 mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          <div className="forgot">
            <h3 className="text-center text-primary fw-bold my-3">
              <i className="bi bi-unlock"></i> Récupération de mot de passe
            </h3>
            <p className="my-3">
              En suivant ces étapes , vous arriverez a récupérer votre mot de passe
            </p>
            <ul className="list-group">
              <li className="list-group-item">
                <span className="text-primary text-medium">1. </span> Entrer votre adresse
                mail.
              </li>
              <li className="list-group-item">
                <span className="text-primary text-medium">2. </span> étape 2 ....
              </li>
              <li className="list-group-item">
                <span className="text-primary text-medium">3. </span>étape 3
              </li>
            </ul>
          </div>

          {requestSuccessful === undefined && (
            <form className="card mt-4" onSubmit={onSubmit}>
              <div className="card-body">
                <div className="form-group">
                  <label htmlFor="email-for-pass" className="text-primary fw-bold my-3">
                    Votre adresse email
                  </label>
                  <input
                    id="email-for-pass"
                    className="form-control"
                    type="email"
                    name="email"
                    readOnly={requesting}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <small className="form-text text-muted">
                    Veuillez utiliser l'adresse email que vous avez utilisez pendant
                    l'inscription
                  </small>
                </div>
              </div>
              <div className="card-footer d-flex justify-content-between align-items-center">
                <Link className="btn btn-primary" href="/home/candidat/login">
                  revenir vers se connecter
                </Link>
                {!requesting && (
                  <button className="btn btn-primary" disabled={!formValid}>
                    confirmer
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
              </div>
            </form>
          )}

          {requestSuccessful === true && (
            <div className="card mt-4">
              <div className="card-body">
                <h5 className="card-title text-primary">
                  Demande de réinitialisation du mot de passe effectuée avec succès
                </h5>
                <p>
                  Un e-mail a été envoyé à votre compte de messagerie. Cliquez sur le
                  lien dans l'e-mail pour procéder à la réinitialisation du mot de passe.
                  N'oubliez pas de vérifier vos spams si vous ne trouvez pas l'e-mail
                  dans votre boîte de réception.
                </p>
              </div>
            </div>
          )}

          {requestSuccessful === false && (
            <div className="card mt-4">
              <div className="card-body">
                <h5 className="card-title text-danger">
                  Erreur lors de la demande de réinitialisation du mot de passe
                </h5>
                <p>
                  Une erreur s'est produite lors de la demande de réinitialisation du mot
                  de passe. Assurez-vous que l'adresse e-mail fournie est associée à un
                  compte candidat. Si tout va bien de votre côté, veuillez réessayer plus
                  tard.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
