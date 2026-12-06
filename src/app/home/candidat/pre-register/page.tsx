'use client';

import { useState } from 'react';
import { makeConfirmationEmailRequest } from '@/services/public/pre-register';

export default function CandidatPreRegisterPage() {
  const [email, setEmail] = useState('');
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [errorText, setErrorText] = useState<string | undefined>(undefined);
  const [showEmailConfMsg, setShowEmailConfMsg] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showLoading, setShowLoading] = useState(false);

  const formValid =
    email.length > 0 && /\S+@\S+\.\S+/.test(email) && nom.length > 0 && prenom.length > 0;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValid) return;
    setErrorText(undefined);
    setShowError(false);
    setShowLoading(true);
    try {
      await makeConfirmationEmailRequest(email, nom, prenom);
      setShowEmailConfMsg(true);
    } catch (error: any) {
      if (error?.status === 400) {
        setErrorText(
          "Une erreur s'est produite lors de l'exécution de la demande. Il est possible qu'un compte soit déjà lié aux informations fournies"
        );
      } else {
        setErrorText(
          "Une erreur s'est produite lors de la communication avec notre serveur.Réessayez plus tard. Désolé pour le dérangement"
        );
      }
      setShowError(true);
      setShowLoading(false);
    } finally {
      setShowLoading(false);
    }
  };

  return (
    <>
      {!showEmailConfMsg && (
        <div>
          {showError && (
            <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
              {errorText}
            </h5>
          )}
          <form onSubmit={onSubmit}>
            <div className="container-fluid mt-5">
              <h3 className="text-center">S'inscrire</h3>

              <div className="col-5 m-auto form-group mt-3">
                <label className="form-label font-weight-bold fs-3" htmlFor="email">
                  <i className="bi bi-envelope"></i> Email
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  id="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="col-5 m-auto form-group mt-3">
                <label className="form-label font-weight-bold fs-3" htmlFor="nom">
                  <i className="bi bi-person-lines-fill"></i> Nom
                </label>
                <input
                  type="text"
                  name="nom"
                  className="form-control"
                  id="nom"
                  placeholder="Nom"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                />
              </div>

              <div className="col-5 m-auto form-group mt-3">
                <label className="form-label font-weight-bold fs-3" htmlFor="prenom">
                  <i className="bi bi-person-lines-fill"></i> Prenom
                </label>
                <input
                  type="text"
                  name="prenom"
                  className="form-control"
                  id="prenom"
                  placeholder="Prenom"
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                />
              </div>

              <div className="col-5 m-auto form-group mt-3">
                {!showLoading && (
                  <input
                    type="submit"
                    className="btn btn-outline-primary"
                    value="S'inscrire"
                    disabled={!formValid}
                  />
                )}

                {showLoading && (
                  <h5 className="text-primary">
                    <img
                      width={300}
                      height={100}
                      src="/assets/images/connexion/loading.webp"
                    />
                  </h5>
                )}
              </div>
            </div>
          </form>
        </div>
      )}

      {showEmailConfMsg && (
        <div className="col-5 m-auto" style={{ height: '73vh' }}>
          <h3 className="mb-3 text-success">confirmez votre email</h3>
          <h6>
            Pour procéder à votre inscription, un e-mail de confirmation a été envoyé à
            votre adresse e-mail. Assurez-vous de vérifier votre dossier spam au cas où
            vous ne le trouveriez pas dans votre boîte de réception. Le lien de
            vérification est valide pendant 30 minutes. Vous pouvez fermer cette page.
          </h6>
        </div>
      )}
    </>
  );
}
