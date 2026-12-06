'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.DOCTORATE_EN_MEDICINE,
  titleKey: 'candidat.parcours.DOCTORATE_EN_MEDICINE',
  descriptionKey: 'candidat.parcours.description-medecine',
  intituleReadonly: true,
  typeReadonly: true,
  intituleClass: 'dateBac',
  dateClass: 'dateBac',
  specialite: { kind: 'text' },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')}{' '}
      {t('candidat.parcours.DOCTORATE_EN_MEDICINE')}
    </>
  ),
  etablissementLabel: (t) => t('candidat.parcours.etablissement'),
  mentionLabelKey: 'candidat.parcours.mention',
  moyenneLabel: (t) => (
    <>
      {t('candidat.parcours.moyenne')} semestres
    </>
  ),
  diplomeInputClass: 'diplomeBac',
  releveInputClass: 'releveBac',
  justify: 'justify-content-around',
  showDelete: true,
};

export function DoctoratMedecine() {
  return <DiplomaForm config={config} />;
}
