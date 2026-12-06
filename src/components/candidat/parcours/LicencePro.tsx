'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.LICENCE_PROFESSIONNELLE,
  titleKey: 'candidat.parcours.LICENCE_PROFESSIONNELLE',
  intituleReadonly: true,
  typeReadonly: true,
  intituleClass: 'dateBac',
  dateClass: 'dateBac',
  specialite: { kind: 'text' },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')}{' '}
      {t('candidat.parcours.LICENCE_PROFESSIONNELLE')}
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
  justify: 'justify-content-between',
};

export function LicencePro() {
  return <DiplomaForm config={config} />;
}
