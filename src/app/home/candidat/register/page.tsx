'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { clearCredentials } from '@/lib/auth';
import type PreRegistration from '@/models/PreRegistration';
import { registerCandidat, verifyToken } from '@/services/public/register';

type Country = { country: string };

export default function CandidatRegisterPage() {
  const router = useRouter();

  const [isVerifyingToken, setIsVerifyingToken] = useState(true);
  const [showTokenInvalid, setShowTokenInvalid] = useState(false);
  const [showPasswordsMisMatch, setShowPasswordsMisMatch] = useState(false);
  const [preRegData, setPreRegData] = useState<PreRegistration | undefined>(undefined);
  const [showRegError, setShowRegError] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [countries, setCountries] = useState<Country[]>([]);

  const [form, setForm] = useState({
    password: '',
    confPassword: '',
    cin: '',
    cne: '',
    nomAr: '',
    prenomAr: '',
    dateN: '',
    sex: '',
    lieuN: '',
    lieuNAr: '',
    adresse: '',
    ville: '',
    telCandidat: '',
    nationalite: '',
    sitFam: 'celebataire',
    handCap: 'non',
    thandCap: 'aucune',
  });

  useEffect(() => {
    clearCredentials();

    const token = new URLSearchParams(window.location.search).get('token');
    if (!token) {
      setShowTokenInvalid(true);
      setIsVerifyingToken(false);
      return;
    }

    let cancelled = false;
    verifyToken(token)
      .then((data) => {
        if (!cancelled) setPreRegData(data);
      })
      .catch(() => {
        if (!cancelled) {
          setShowTokenInvalid(true);
          setIsVerifyingToken(false);
        }
      })
      .finally(() => {
        if (!cancelled) setIsVerifyingToken(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    fetch('https://countriesnow.space/api/v0.1/countries')
      .then((res) => res.json())
      .then((res) => setCountries(res.data))
      .catch(() => {});
  }, []);

  const update =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const formValid =
    form.password.length > 0 &&
    form.confPassword.length > 0 &&
    form.cin.length > 0 &&
    form.cne.length > 0 &&
    form.dateN.length > 0 &&
    form.sex.length > 0 &&
    form.lieuN.length > 0 &&
    form.adresse.length > 0 &&
    form.ville.length > 0 &&
    form.telCandidat.length > 0 &&
    form.nationalite.length > 0;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (showPasswordsMisMatch) return;
    const payload = {
      cne: form.cne,
      nom: preRegData?.nom,
      prenom: preRegData?.prenom,
      email: preRegData?.email,
      password: form.password,
      pays: form.nationalite,
      cin: form.cin,
      nomCandidatAr: form.nomAr,
      prenomCandidatAr: form.prenomAr,
      adresse: form.adresse,
      sexe: form.sex,
      villeDeNaissance: form.lieuN,
      villeDeNaissanceAr: form.lieuNAr,
      ville: form.ville,
      dateDeNaissance: form.dateN,
      typeDeHandiCape: form.thandCap,
      situationfamiliale: form.sitFam,
    };
    setIsRegistering(true);
    try {
      await registerCandidat(payload);
      router.push('/home/candidat/login');
    } catch {
      setShowRegError(true);
    }
  };

  return (
    <div className="container h-100 my-3">
      <div className="row d-flex justify-content-center align-items-center h-100">
        <div className="col-lg-11 col-xl-11">
          <div className="card text-black p-3">
            {!isVerifyingToken && !showTokenInvalid && (
              <div>
                <form onSubmit={onSubmit}>
                  <div className="row mb-3">
                    <div className="col-lg-3">
                      <label htmlFor="Email" className="col-form-label-sm h6 control-label">
                        Email
                      </label>
                      <input
                        className="form-control form-control-sm keyboardInput"
                        type="email"
                        name="email"
                        id="email"
                        disabled
                        value={preRegData?.email ?? ''}
                        onChange={() => {}}
                      />
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="nom" className="col-form-label-sm h6 control-label">
                        Nom
                      </label>
                      <input
                        className="form-control form-control-sm"
                        type="text"
                        name="nom"
                        id="nom"
                        disabled
                        value={preRegData?.nom ?? ''}
                        onChange={() => {}}
                      />
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="prenom" className="col-form-label-sm h6 control-label">
                        Prenom
                      </label>

                      <input
                        className="form-control form-control-sm"
                        type="text"
                        name="prenom"
                        id="prenom"
                        disabled
                        value={preRegData?.prenom ?? ''}
                        onChange={() => {}}
                      />
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="password" className="col-form-label-sm h6 control-label">
                        Mot de passe
                      </label>
                      <input
                        className="form-control form-control-sm"
                        type="password"
                        name="password"
                        id="password"
                        value={form.password}
                        onChange={update('password')}
                      />
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-lg-3">
                      <label
                        className="col-form-label-sm h6 control-label"
                        htmlFor="confPassword"
                      >
                        Confirmer mot de passe
                      </label>
                      <input
                        className="form-control form-control-sm"
                        type="password"
                        name="confPassword"
                        id="confPassword"
                        value={form.confPassword}
                        onChange={(e) => {
                          const value = e.target.value;
                          setForm((prev) => ({ ...prev, confPassword: value }));
                          setShowPasswordsMisMatch(value !== form.password);
                        }}
                      />
                    </div>

                    {showPasswordsMisMatch && (
                      <p className="text-danger">Les mots de passe ne correspondent pas</p>
                    )}

                    <div className="col-lg-3">
                      <label htmlFor="cin" className="col-form-label-sm h6 control-label">
                        CIN
                      </label>
                      <input
                        className="form-control form-control-sm"
                        type="text"
                        name="cin"
                        id="cin"
                        value={form.cin}
                        onChange={update('cin')}
                      />
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="cne" className="col-form-label-sm h6 control-label">
                        CNE
                      </label>
                      <input
                        type="text"
                        name="cne"
                        id="cne"
                        className="form-control form-control-sm"
                        value={form.cne}
                        onChange={update('cne')}
                      />
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="nomAr" className="col-form-label-sm h6 control-label">
                        Nom en arabe
                      </label>
                      <input
                        type="text"
                        name="nomAr"
                        className="keyboardInput form-control form-control-sm"
                        id="nomAr"
                        dir="rtl"
                        value={form.nomAr}
                        onChange={update('nomAr')}
                      />
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-lg-3">
                      <label htmlFor="prenomAr" className="col-form-label-sm h6 control-label">
                        Prenom en arabe
                      </label>
                      <input
                        className="keyboardInput form-control form-control-sm"
                        type="text"
                        name="prenomAr"
                        id="prenomAr"
                        dir="rtl"
                        value={form.prenomAr}
                        onChange={update('prenomAr')}
                      />
                    </div>

                    <div className="col-lg-3">
                      <label htmlFor="dateN" className="col-form-label-sm h6 control-label">
                        Date de naissance
                      </label>
                      <input
                        type="date"
                        className="form-control form-control-sm"
                        name="dateN"
                        id="dateN"
                        value={form.dateN}
                        onChange={update('dateN')}
                      />
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="sex" className="col-form-label-sm h6 control-label">
                        Sexe
                      </label>
                      <select
                        name="sex"
                        id="sex"
                        className="form-control form-control-sm "
                        value={form.sex}
                        onChange={update('sex')}
                      >
                        <option value="m">Masculine</option>
                        <option value="f">Feminine</option>
                      </select>
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="lieuN" className="col-form-label-sm h6 control-label">
                        Lieu de naissance
                      </label>
                      <input
                        type="text"
                        name="lieuN"
                        id="lieuN"
                        className="form-control form-control-sm"
                        value={form.lieuN}
                        onChange={update('lieuN')}
                      />
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-lg-3">
                      <label htmlFor="lieuNAr" className="col-form-label-sm h6 control-label">
                        Lieu de naissance en arabe
                      </label>
                      <input
                        type="text"
                        name="lieuNAr"
                        id="lieuNAr"
                        className="form-control form-control-sm keyboardInput"
                        dir="rtl"
                        value={form.lieuNAr}
                        onChange={update('lieuNAr')}
                      />
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="adresse" className="col-form-label-sm h6 control-label">
                        Adresse
                      </label>
                      <textarea
                        name="adresse"
                        id="adresse"
                        cols={10}
                        rows={5}
                        placeholder="Adresse"
                        className="form-control form-control-sm"
                        value={form.adresse}
                        onChange={update('adresse')}
                      ></textarea>
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="ville" className="col-form-label-sm h6 control-label">
                        Ville
                      </label>
                      <input
                        type="text"
                        name="ville"
                        id="ville"
                        className="form-control form-control-sm "
                        value={form.ville}
                        onChange={update('ville')}
                      />
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="telCandidat" className="col-form-label-sm h6 control-label">
                        Numero de telephone
                      </label>
                      <input
                        type="tel"
                        name="telCandidat"
                        className="form-control form-control-sm"
                        id="telCandidat"
                        value={form.telCandidat}
                        onChange={update('telCandidat')}
                      />
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-lg-3">
                      <label htmlFor="nationalite" className="col-form-label-sm h6 control-label">
                        Nationalite
                      </label>

                      <select
                        name="nationalite"
                        id="nationalite"
                        className="form-control form-control-sm"
                        value={form.nationalite}
                        onChange={update('nationalite')}
                      >
                        {countries.map((country) => (
                          <option key={country.country} value={country.country}>
                            {country.country}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="sitFam" className="col-form-label-sm h6 control-label">
                        Situation familiale
                      </label>
                      <select
                        name="sitFam"
                        id="sitFam"
                        className="form-control form-control-sm"
                        value={form.sitFam}
                        onChange={update('sitFam')}
                      >
                        <option value="celebataire">Célibataire</option>
                        <option value="mariee">Mariee</option>
                      </select>
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="handCap" className="col-form-label-sm h6 control-label">
                        Êtes-vous handicapé ?
                      </label>
                      <select
                        name="handCap"
                        id="handCap"
                        className="form-control form-control-sm keyboardInput"
                        value={form.handCap}
                        onChange={update('handCap')}
                      >
                        <option value="oui">Oui</option>
                        <option value="non">Non</option>
                      </select>
                    </div>
                    <div className="col-lg-3">
                      <label htmlFor="thandCap" className="col-form-label-sm h6 control-label">
                        Type de handicap (si oui)
                      </label>
                      <select
                        name="thandCap"
                        id="thandCap"
                        className="form-control form-control-sm keyboardInput"
                        value={form.thandCap}
                        onChange={update('thandCap')}
                      >
                        <option value="handicape_physique">Handicap Physique</option>
                        <option value="handicape_auditif">Handicap Auditif</option>
                        <option value="handicape_visuel">Handicap Visuel</option>
                        <option value="autre">Autre</option>
                        <option value="aucune">Aucune</option>
                      </select>
                    </div>
                  </div>
                  {!isRegistering && (
                    <input
                      type="submit"
                      value="S'inscrire"
                      className="btn btn-primary"
                      disabled={!formValid}
                    />
                  )}

                  {isRegistering && (
                    <h5 className="text-primary">
                      Veuillez patienter, enregistrement du compte en cours
                    </h5>
                  )}
                </form>
                {showRegError && (
                  <h4 className="text-danger">
                    Erreur lors de l'enregistrement. Vérifiez si vous n'avez pas encore
                    créé de compte.
                  </h4>
                )}
              </div>
            )}

            {isVerifyingToken && (
              <div className="col-7 text-center m-auto p-3">
                <h5 className="text-primary">
                  Veuillez patienter, vérification de vos informations de
                  préinscription...
                </h5>
              </div>
            )}

            {showTokenInvalid && (
              <div className="col-7 text-center m-auto">
                <h4 className="text-light bg-danger p-3">
                  Le jeton que nous avons reçu est invalide ou a expiré
                </h4>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
