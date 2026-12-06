'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { TypeDut } from '@/services/candidat/candidat';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.DUT,
  titleKey: 'candidat.parcours.DUT',
  descriptionKey: 'candidat.parcours.decription-dut',
  intituleReadonly: false,
  typeReadonly: false,
  intituleClass: 'dateBac',
  dateClass: 'dateBac',
  specialite: { kind: 'select', options: TypeDut },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')} {t('candidat.parcours.DUT')}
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
      {t('candidat.parcours.moyenne')} semestres 4:
    </>
  ),
  diplomeInputClass: 'diplomeBac',
  releveInputClass: '',
  justify: 'justify-content-between',
};

export function Dut() {
  return <DiplomaForm config={config} />;
}
