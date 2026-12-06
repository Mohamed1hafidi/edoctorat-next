'use client';

import { useEffect, useState } from 'react';
import { getCandidatInfo, updateCandidatInfo } from '@/services/candidat/candidat';
import { getCountries } from '@/services/candidat/countries';
import { updateUserInfo } from '@/lib/auth';
import { useAuth } from '@/lib/auth-context';
import { useTranslation } from '@/lib/i18n';
import type { Candidat } from '@/models/Candidat';
import styles from './info-personnels.module.css';

type FormState = {
  prenom: string;
  nom: string;
  nomCandidatAr: string;
  prenomCandidatAr: string;
  cin: string;
  cne: string;
  adresse: string;
  adresseAr: string;
  pays: string;
  sexe: string;
  villeDeNaissance: string;
  villeDeNaissanceAr: string;
  ville: string;
  dateDeNaissance: string;
  typeDeHandiCape: string;
  academie: string;
  mailCandidat: string;
  telCandidat: string;
  pathPhoto: string;
  situation_familiale: string;
  fonctionnaire: string;
};

const initialForm: FormState = {
  prenom: '',
  nom: '',
  nomCandidatAr: '',
  prenomCandidatAr: '',
  cin: '',
  cne: '',
  adresse: '',
  adresseAr: '',
  pays: '',
  sexe: '',
  villeDeNaissance: '',
  villeDeNaissanceAr: '',
  ville: '',
  dateDeNaissance: '',
  typeDeHandiCape: '',
  academie: '',
  mailCandidat: '',
  telCandidat: '',
  pathPhoto: '',
  situation_familiale: '',
  fonctionnaire: '',
};

export default function InfoPersonnels() {
  const { refreshUser } = useAuth();
  const { t } = useTranslation();

  const [isUpdating, setIsUpdating] = useState(false);
  const [permitUpdate, setPermitUpdate] = useState(true);
  const [errorText, setErrorText] = useState<string | undefined>(undefined);
  const [isFetchingInfo, setIsFetchingInfo] = useState(true);
  const [countries, setCountries] = useState<any>(undefined);
  const [selectedFile, setSelectedFile] = useState<File | undefined>(undefined);
  const [candidatInfo, setCandidatInfo] = useState<Candidat | undefined>(
    undefined
  );
  const [photoLink, setPhotoLink] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<FormState>(initialForm);

  useEffect(() => {
    getCountries().then((res) => {
      setCountries(res.data);
    });

    getCandidatInfo()
      .then((res) => {
        setIsFetchingInfo(false);
        setCandidatInfo(res);
        setForm((prev) => ({
          ...prev,
          prenom: res.prenom,
          prenomCandidatAr: res.prenomCandidatAr ?? '',
          nom: res.nom,
          nomCandidatAr: res.nomCandidatAr ?? '',
          cin: res.cin,
          cne: res.cne,
          adresse: res.adresse,
          adresseAr: res.adresseAr ?? '',
          pays: res.pays,
          ville: res.ville,
          villeDeNaissance: res.villeDeNaissance,
          villeDeNaissanceAr: res.villeDeNaissanceAr ?? '',
          dateDeNaissance: res.dateDeNaissance,
          academie: res.academie ?? '',
          mailCandidat: res.email,
          telCandidat: res.telCandidat,
          situation_familiale: res.situation_familiale ?? '',
          sexe: res.sexe,
        }));

        if (res.pathPhoto) {
          setPhotoLink(
            res.pathPhoto.substring(res.pathPhoto.lastIndexOf('/') + 1)
          );
        }
      })
      .catch(() => {
        setTimeout(() => window.location.reload(), 2000);
      });
  }, []);

  const setField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onFileSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event.target as HTMLInputElement;
    const files = target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.size > 1000000) {
        setErrorText(
          'La taille du fichier ne peut pas être supérieure à 1 Mo.'
        );
        setPermitUpdate(false);
      } else {
        setErrorText(undefined);
        setPermitUpdate(true);
        setSelectedFile(file);
      }
    }
  };

  const updateCandidat = () => {
    setErrorText(undefined);
    setIsUpdating(true);

    const formData = new FormData();
    (Object.keys(form) as (keyof FormState)[]).forEach((key) => {
      formData.append(key, form[key] ?? '');
    });
    if (selectedFile) {
      formData.set('pathPhoto', selectedFile, selectedFile.name);
    }

    updateCandidatInfo(formData)
      .then((d) => {
        if (d) {
          updateUserInfo(d.nom, d.prenom, d.pathPhoto);
          refreshUser();
        }
      })
      .catch(() => {
        setErrorText(
          "Une erreur s'est produite lors de la mise à jour. Revérifiez vos données ou réessayez plus tard."
        );
      })
      .finally(() => setIsUpdating(false));
  };

  return (
    <div className={styles.root}>
      {isFetchingInfo && (
        <div>
          <h4>
            <img
              src="/assets/images/connexion/loading.webp"
              width="300"
              height="100"
            />
          </h4>
        </div>
      )}
      {!isFetchingInfo && (
        <div className="row">
          {errorText && (
            <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
              {errorText}
            </h5>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateCandidat();
            }}
          >
            <div className="row mb-3">
              <div className="col-lg-10">
                <div className="mb-3">
                  <label htmlFor="formFile" className="form-label">
                    {t('candidat.info_perso.importer_photo_profil')}
                  </label>
                  <span className="text-danger fw-bold">(Taille &lt;= 1mb)</span>
                  {photoLink && (
                    <p className="text-primary ">
                      <i className="bi bi-image"></i>{' '}
                      <span className="fw-bold text-decoration-underline m-1">
                        {t('candidat.info_perso.photo_courant')}
                      </span>{' '}
                      {photoLink}
                    </p>
                  )}
                  <input
                    onChange={onFileSelected}
                    className="form-control"
                    type="file"
                    accept="image/png, image/jpeg, image/bmp"
                  />
                </div>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_nom"
                  >
                    {t('candidat.info_perso.Nom')}
                  </label>
                  <input
                    type="text"
                    name="nom"
                    className="form-control form-control-sm"
                    maxLength={50}
                    required
                    value={form.nom}
                    onChange={(e) => setField('nom', e.target.value)}
                    id="id_nom"
                  />
                </div>
              </div>
              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_prenom"
                  >
                    {t('candidat.info_perso.Prenom')}
                  </label>
                  <input
                    type="text"
                    name="prenom"
                    className="form-control form-control-sm"
                    maxLength={50}
                    required
                    id="id_prenom"
                    value={form.prenom}
                    onChange={(e) => setField('prenom', e.target.value)}
                  />
                </div>
              </div>
              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_cin"
                  >
                    {t('candidat.info_perso.CIN')}
                  </label>
                  <input
                    type="text"
                    name="cin"
                    className="form-control form-control-sm"
                    maxLength={12}
                    min="2"
                    required
                    id="id_cin"
                    value={form.cin}
                    onChange={(e) => setField('cin', e.target.value)}
                  />
                </div>
              </div>
              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_cne"
                  >
                    {t('candidat.info_perso.CNE')}
                  </label>
                  <input
                    type="text"
                    name="cne"
                    className="form-control form-control-sm"
                    maxLength={12}
                    min="2"
                    required
                    value={form.cne}
                    onChange={(e) => setField('cne', e.target.value)}
                    id="id_cne"
                  />
                </div>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-lg-3">
                <div className="form-group">
                  <label className="col-form-label-sm h6" htmlFor="id_nom_ar">
                    {t('candidat.info_perso.Nom_ar')}
                  </label>
                  <input
                    type="text"
                    name="nom_ar"
                    className="form-control form-control-sm keyboardInput"
                    dir="rtl"
                    maxLength={50}
                    id="id_nom_ar"
                    value={form.nomCandidatAr}
                    onChange={(e) => setField('nomCandidatAr', e.target.value)}
                  />
                </div>
              </div>
              <div className="col-lg-3">
                <div className="form-group">
                  <label
                    className="col-form-label-sm h6"
                    htmlFor="id_prenom_ar"
                  >
                    {t('candidat.info_perso.Prenom_ar')}
                  </label>
                  <input
                    type="text"
                    name="prenom_ar"
                    className="form-control form-control-sm keyboardInput"
                    dir="rtl"
                    maxLength={50}
                    id="id_prenom_ar"
                    value={form.prenomCandidatAr}
                    onChange={(e) =>
                      setField('prenomCandidatAr', e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_date_naissance"
                  >
                    {t('candidat.info_perso.date_naissance')}
                  </label>

                  <input
                    type="date"
                    name="date_naissance"
                    className="form-control form-control-sm"
                    required
                    id="id_date_naissance"
                    value={form.dateDeNaissance}
                    onChange={(e) =>
                      setField('dateDeNaissance', e.target.value)
                    }
                  />
                </div>
              </div>
              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_sexe"
                  >
                    {t('candidat.info_perso.sexe')}
                  </label>

                  <div className="form-group">
                    <select
                      className="form-select form-select-sm"
                      name="sexe"
                      required
                      id="id_sexe"
                      value={form.sexe}
                      onChange={(e) => setField('sexe', e.target.value)}
                    >
                      <option value="m">
                        {t('candidat.info_perso.masculine')}
                      </option>
                      <option value="f">
                        {t('candidat.info_perso.feminine')}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_lieu_naissance"
                  >
                    {t('candidat.info_perso.lieu_naissance')}
                  </label>
                  <input
                    type="text"
                    name="lieu_naissance"
                    className="form-control form-control-sm"
                    maxLength={200}
                    required
                    id="id_lieu_naissance"
                    value={form.villeDeNaissance}
                    onChange={(e) =>
                      setField('villeDeNaissance', e.target.value)
                    }
                  />
                </div>
              </div>
              <div className="col-lg-3">
                <div className="form-group">
                  <label
                    className="col-form-label-sm h6"
                    htmlFor="id_lieu_naissance_ar"
                  >
                    {t('candidat.info_perso.lieu_naissance_ar')}
                  </label>
                  <input
                    type="text"
                    name="lieu_naissance_ar"
                    className="form-control form-control-sm keyboardInput"
                    dir="rtl"
                    maxLength={200}
                    id="id_lieu_naissance_ar"
                    value={form.villeDeNaissanceAr}
                    onChange={(e) =>
                      setField('villeDeNaissanceAr', e.target.value)
                    }
                  />
                </div>
              </div>
              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_adresse_personnelle"
                  >
                    {t('candidat.info_perso.adresse_residence')}
                  </label>
                  <input
                    type="text"
                    name=""
                    className="form-control form-control-sm"
                    maxLength={300}
                    required
                    id="id_adresse_personnelle"
                    value={form.adresse}
                    onChange={(e) => setField('adresse', e.target.value)}
                  />
                </div>
              </div>

              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_ville"
                  >
                    {t('candidat.info_perso.ville_naissance')}
                  </label>
                  <input
                    type="text"
                    name="ville"
                    className="form-control form-control-sm"
                    maxLength={45}
                    required
                    id="id_ville"
                    value={form.ville}
                    onChange={(e) => setField('ville', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_lieu_naissance"
                  >
                    {t('candidat.info_perso.ville_naissance_ar')}
                  </label>
                  <input
                    type="text"
                    name="ville_naissance"
                    className="form-control form-control-sm keyboardInput"
                    maxLength={17}
                    dir="rtl"
                    id="id_lieu_naissance"
                    value={form.villeDeNaissanceAr}
                    onChange={(e) =>
                      setField('villeDeNaissanceAr', e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_telephone"
                  >
                    {t('candidat.info_perso.telephone')}
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    className="form-control form-control-sm"
                    maxLength={20}
                    required
                    id="id_telephone"
                    value={form.telCandidat}
                    onChange={(e) => setField('telCandidat', e.target.value)}
                  />
                </div>
              </div>

              <div className="col-lg-3">
                <div className="form-group required">
                  <label
                    className="col-form-label-sm h6 control-label"
                    htmlFor="id_Province_bac"
                  >
                    {t('candidat.info_perso.Pays')}
                  </label>
                  <select
                    className="form-control form-control-sm"
                    required
                    id="id_Province_bac"
                    value={form.pays}
                    onChange={(e) => setField('pays', e.target.value)}
                  >
                    {countries &&
                      countries.map((country: any) => (
                        <option
                          value={country.country}
                          key={country.country}
                        >
                          {country.country}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="col-lg-3">
                <div className="form-group required">
                  <label className="col-form-label-sm h6 control-label">
                    {t('candidat.info_perso.fonctionnaire')}
                  </label>
                  <select
                    className="form-select form-select-sm"
                    name=""
                    value={form.fonctionnaire}
                    onChange={(e) =>
                      setField('fonctionnaire', e.target.value)
                    }
                  >
                    <option value="oui">oui</option>
                    <option value="non">non</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="col-3 my-3">
              {!isUpdating && (
                <button
                  className="btn btn-primary m-auto"
                  type="submit"
                  disabled={!permitUpdate}
                >
                  {t('candidat.info_perso.confirmer')}
                </button>
              )}
              {isUpdating && (
                <h4>
                  <img
                    src="/assets/images/connexion/loading.webp"
                    width="300"
                    height="100"
                  />
                </h4>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
