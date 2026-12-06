'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { TypeBac } from '@/services/candidat/candidat';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.BAC,
  titleKey: 'candidat.parcours.BAC',
  descriptionKey: 'candidat.parcours.decription-bac',
  intituleReadonly: true,
  typeReadonly: true,
  intituleClass: 'dateBac',
  dateClass: 'dateBac',
  specialite: { kind: 'select', options: TypeBac },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')} {t('candidat.parcours.BAC')}
    </>
  ),
  etablissementLabel: (t) => t('candidat.parcours.etablissement'),
  mentionLabelKey: 'candidat.parcours.mention',
  moyenneLabel: (t) => (
    <>
      {t('candidat.parcours.moyenne')} Baccalauréat:
    </>
  ),
  diplomeInputClass: 'diplomeBac',
  releveInputClass: 'releveBac',
  justify: 'justify-content-between',
  errorInsideCard: true,
};

export function Bac() {
  return <DiplomaForm config={config} />;
}
