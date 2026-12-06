'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { DeugTypes } from '@/services/candidat/candidat';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.DEUG,
  titleKey: 'candidat.parcours.DEUG',
  descriptionKey: 'candidat.parcours.description-deug',
  intituleReadonly: true,
  typeReadonly: true,
  intituleClass: 'dateBac',
  dateClass: 'dateBac',
  specialite: { kind: 'select', options: DeugTypes },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')} {t('candidat.parcours.DEUG')}
    </>
  ),
  etablissementLabel: (t) => (
    <>
      {t('candidat.parcours.etablissement')} / {t('candidat.parcours.université')}
    </>
  ),
  mentionLabelKey: 'candidat.parcours.mention',
  moyenneLabel: (t) => (
    <>
      {t('candidat.parcours.moyenne')} semestres 4
    </>
  ),
  diplomeInputClass: 'diplomeBac',
  releveInputClass: 'releveBac',
  justify: 'justify-content-between',
};

export function Deug() {
  return <DiplomaForm config={config} />;
}
