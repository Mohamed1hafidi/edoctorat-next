'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.MASTER_EN_SCIENCE_TECHNIQUE,
  titleKey: 'candidat.parcours.MASTER_EN_SCIENCE_TECHNIQUE',
  descriptionKey: 'candidat.parcours.description-master-st',
  intituleReadonly: true,
  typeReadonly: true,
  intituleClass: 'dateBac',
  dateClass: 'dateBac',
  specialite: { kind: 'text', className: 'dateBac' },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')}{' '}
      {t('candidat.parcours.MASTER_EN_SCIENCE_TECHNIQUE')}
    </>
  ),
  etablissementLabel: (t) => t('candidat.parcours.etablissement'),
  mentionLabelKey: 'candidat.parcours.province',
  moyenneLabel: (t) => (
    <>
      {t('candidat.parcours.moyenne')} semestres
    </>
  ),
  diplomeInputClass: 'diplomeBac',
  releveInputClass: 'releveBac',
  justify: 'justify-content-between',
};

export function MasterSt() {
  return <DiplomaForm config={config} />;
}
