'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.BTS,
  titleKey: 'candidat.parcours.BTS',
  descriptionKey: 'candidat.parcours.description-bts',
  intituleReadonly: true,
  typeReadonly: true,
  intituleClass: 'dateBac',
  dateClass: 'dateBac',
  specialite: { kind: 'text', className: 'dateBac' },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')} {t('candidat.parcours.BTS')}
    </>
  ),
  etablissementLabel: (t) => t('candidat.parcours.etablissement'),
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

export function Bts() {
  return <DiplomaForm config={config} />;
}
