'use client';

import type { ReactNode } from 'react';
import { useTranslation } from '@/lib/i18n';
import { mentions } from '@/services/candidat/candidat';
import { useDiplomaForm } from './useDiplomaForm';

type Translate = (key: string) => string;

export type SpecialiteConfig =
  | { kind: 'text'; className?: string }
  | { kind: 'select'; options: { name: string; value: string }[] };

export type DiplomaFormConfig = {
  type: string;
  titleKey: string;
  descriptionKey?: string;
  intituleReadonly: boolean;
  typeReadonly: boolean;
  intituleClass: string;
  dateClass: string;
  specialite: SpecialiteConfig;
  dateLabel: (t: Translate) => ReactNode;
  etablissementLabel: (t: Translate) => ReactNode;
  mentionLabelKey: string;
  moyenneLabel: (t: Translate) => ReactNode;
  diplomeInputClass: string;
  releveInputClass: string;
  justify: 'justify-content-between' | 'justify-content-around';
  showDelete?: boolean;
  errorInsideCard?: boolean;
};

export function DiplomaForm({ config }: { config: DiplomaFormConfig }) {
  const { t } = useTranslation();
  const f = useDiplomaForm(config.type);

  const errorBlock = f.errorText ? (
    <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
      {f.errorText}
    </h5>
  ) : null;

  return (
    <>
      {f.isFetchingInfo && (
        <div>
          <h4>
            <img
              src="/assets/images/connexion/loading.webp"
              width={300}
              height={100}
              alt=""
            />
          </h4>
        </div>
      )}

      {!f.isFetchingInfo && (
        <div className="row">
          {!config.errorInsideCard && errorBlock}

          <div className="form-card my-3">
            <h3 className="text-primary mt-3 border border-primary text-center p-3">
              {t(config.titleKey)}
            </h3>

            {config.descriptionKey && (
              <p className="text-primary mt-3 border border-primary text-center p-3">
                <i className="bi bi-exclamation-triangle fs-3 text-danger font-weight-bold"></i>
                {t(config.descriptionKey)}
              </p>
            )}

            {config.errorInsideCard && errorBlock}

            <form onSubmit={f.onSubmit}>
              <div className="row">
                <div className="col-sm-9 col-lg-4">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="intitule">
                      {t('candidat.parcours.intitulé')}
                    </label>
                    <input
                      type="text"
                      className={`form-control form-control-sm ${config.intituleClass}`.trim()}
                      required
                      id="intitule"
                      value={f.form.intitule}
                      readOnly={config.intituleReadonly}
                      onChange={(e) => f.setField('intitule', e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-sm-9 col-lg-4">
                  <div className="form-group required">
                    <label
                      className="col-form-label-sm control-label"
                      htmlFor="id_date_diplome_bac"
                    >
                      {t('candidat.parcours.type')}
                    </label>
                    <input
                      className="form-control form-control-sm"
                      type="text"
                      value={f.form.type}
                      readOnly={config.typeReadonly}
                      onChange={(e) => f.setField('type', e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-sm-3 col-lg-4 mb-3">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label" htmlFor="id_bac">
                      {t('candidat.parcours.spécialité')}
                    </label>
                    {config.specialite.kind === 'select' ? (
                      <select
                        className="form-control form-control-sm"
                        id="id_bac"
                        value={f.form.specialite}
                        onChange={(e) => f.setField('specialite', e.target.value)}
                      >
                        {config.specialite.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.value}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        className={`form-control form-control-sm ${config.specialite.className ?? ''}`.trim()}
                        required
                        value={f.form.specialite}
                        onChange={(e) => f.setField('specialite', e.target.value)}
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-lg-3">
                  <div className="form-group required">
                    <label
                      className="col-form-label-sm control-label"
                      htmlFor="id_date_diplome_bac"
                    >
                      {config.dateLabel(t)}
                    </label>
                    <input
                      type="date"
                      className={`form-control form-control-sm ${config.dateClass}`.trim()}
                      required
                      id="id_date_diplome_bac"
                      value={f.form.dateCommission}
                      onChange={(e) => f.setField('dateCommission', e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-3">
                  <div className="form-group required">
                    <label
                      className="col-form-label-sm control-label"
                      htmlFor="id_Province_bac"
                    >
                      {t('candidat.parcours.pays')}
                    </label>
                    <select
                      className="form-control form-control-sm"
                      required
                      id="id_Province_bac"
                      value={f.form.pays}
                      onChange={(e) => f.setField('pays', e.target.value)}
                    >
                      {f.countries.map((country) => (
                        <option key={country.country} value={country.country}>
                          {country.country}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="col-3">
                  <div className="form-group required">
                    <label
                      className="col-form-label-sm control-label"
                      htmlFor="id_ville_bac"
                    >
                      {t('candidat.parcours.ville')}
                    </label>
                    <input
                      className="form-control form-control-sm"
                      type="text"
                      value={f.form.ville}
                      onChange={(e) => f.setField('ville', e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-3">
                  <div className="form-group required">
                    <label className="col-form-label-sm control-label">
                      {t('candidat.parcours.province')}
                    </label>
                    <input
                      type="text"
                      name="province"
                      className="form-control form-control-sm"
                      maxLength={50}
                      required
                      id="id_ville_bac"
                      value={f.form.province}
                      onChange={(e) => f.setField('province', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-4 col-lg-4 col-sm-6">
                  <div className="form-group required">
                    <label
                      className="col-form-label-sm control-label"
                      htmlFor="id_mentionbac"
                    >
                      {t(config.mentionLabelKey)}
                    </label>
                    <select
                      className="form-control form-control-sm"
                      id="id_mentionbac"
                      value={f.form.mention}
                      onChange={(e) => f.setField('mention', e.target.value)}
                    >
                      {mentions.map((m) => (
                        <option key={m.value} value={m.value}>
                          {m.value}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="col-md-4 col-lg-4 col-sm-6">
                  <div className="form-group required">
                    <label
                      className="col-form-label-sm control-label"
                      htmlFor="id_nom_bac"
                    >
                      {config.etablissementLabel(t)}
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm etablissementBac"
                      maxLength={50}
                      required
                      id="id_nom_bac"
                      value={f.form.etablissement}
                      onChange={(e) => f.setField('etablissement', e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-md-4 col-lg-4 col-sm-12">
                  <div className="form-group required">
                    <label
                      className="col-form-label-sm control-label"
                      htmlFor="id_moyenne_bac"
                    >
                      {config.moyenneLabel(t)}
                    </label>
                    <input
                      type="number"
                      step=".01"
                      max="20.0"
                      className="form-control form-control-sm"
                      maxLength={50}
                      required
                      id="id_moyenne_bac"
                      value={f.form.moyen_generale}
                      onChange={(e) => f.setField('moyen_generale', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="row mt-5">
                <div className="mb-3">
                  <label htmlFor="bac_dip" className="form-label">
                    {t('candidat.parcours.diplome')} {t(config.titleKey)} pdf{' '}
                    <span className="text-danger h6"> &lt; 4MO </span>
                  </label>
                  {f.diplomeFileLink && (
                    <h6 className="text-primary">
                      {t('candidat.parcours.fichier_courant')} : {f.diplomeFileLink}
                    </h6>
                  )}
                  <input
                    className={`form-control ${config.diplomeInputClass}`.trim()}
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => f.onFileSelected(e, 'dfile')}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="relBac" className="form-label">
                    {t('candidat.parcours.releves')} pdf{' '}
                    <span className="text-danger h6"> &lt; 4MO </span>
                  </label>
                  {f.releveFileLink && (
                    <h6 className="text-primary">
                      {t('candidat.parcours.fichier_courant')} : {f.releveFileLink}
                    </h6>
                  )}
                  <input
                    className={`form-control ${config.releveInputClass}`.trim()}
                    type="file"
                    id="relBac"
                    accept="application/pdf"
                    onChange={(e) => f.onFileSelected(e, 'rfile')}
                  />
                </div>
              </div>

              <div
                className={`col col-sm-12 col-lg-6 d-flex ${config.justify} align-items-center`}
              >
                {!f.isUpdating && (
                  <button
                    className="btn btn-primary btn-sm"
                    type="submit"
                    disabled={!f.isValid}
                  >
                    <i className="bi bi-check-circle"></i>{' '}
                    {t('candidat.info_perso.confirmer')}
                  </button>
                )}

                {config.showDelete && (
                  <button
                    className="btn btn-danger btn-sm"
                    type="submit"
                    onClick={f.onDelete}
                  >
                    <i className="bi bi-trash3"></i> supprimer
                  </button>
                )}

                {f.isUpdating && (
                  <span
                    className="spinner-grow text-primary spinner-grow-lg"
                    role="status"
                    aria-hidden="true"
                  ></span>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
