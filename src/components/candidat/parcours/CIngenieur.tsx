'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.CI,
  titleKey: 'candidat.parcours.CI',
  intituleReadonly: true,
  typeReadonly: true,
  intituleClass: 'dateCI',
  dateClass: 'dateCI',
  specialite: { kind: 'text', className: 'dateCI' },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')} {t('candidat.parcours.CI')}
    </>
  ),
  etablissementLabel: (t) => t('candidat.parcours.etablissement'),
  mentionLabelKey: 'candidat.parcours.mention',
  moyenneLabel: (t) => (
    <>
      {t('candidat.parcours.moyenne')} de tous les semestres:
    </>
  ),
  diplomeInputClass: 'diplomeCI',
  releveInputClass: 'releveCI',
  justify: 'justify-content-between',
};

export function CIngenieur() {
  return <DiplomaForm config={config} />;
}
