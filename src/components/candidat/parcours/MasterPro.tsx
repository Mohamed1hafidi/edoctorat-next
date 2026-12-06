'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { DiplomaForm, type DiplomaFormConfig } from './DiplomaForm';

const config: DiplomaFormConfig = {
  type: DiplomeType.MASTER_SPECIALISE,
  titleKey: 'candidat.parcours.MASTER_SPECIALISE',
  descriptionKey: 'candidat.parcours.description-master-pro',
  intituleReadonly: true,
  typeReadonly: true,
  intituleClass: 'dateBac',
  dateClass: 'dateBac',
  specialite: { kind: 'text', className: 'dateBac' },
  dateLabel: (t) => (
    <>
      {t('candidat.parcours.date')}{' '}
      {t('candidat.parcours.MASTER_SPECIALISE')}
    </>
  ),
  etablissementLabel: (t) => t('candidat.parcours.etablissement'),
  mentionLabelKey: 'candidat.parcours.mention',
  moyenneLabel: (t) => (
    <>
      {t('candidat.parcours.moyenne')} {t('candidat.parcours.nom_master_pro')}
    </>
  ),
  diplomeInputClass: 'diplomeBac',
  releveInputClass: 'releveBac',
  justify: 'justify-content-between',
};

export function MasterPro() {
  return <DiplomaForm config={config} />;
}
