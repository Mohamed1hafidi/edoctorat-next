'use client';

import { DiplomeType } from '@/enums/DiplomeType';
import { Bac } from './Bac';
import { Bts } from './Bts';
import { CIngenieur } from './CIngenieur';
import { Deug } from './Deug';
import { Deust } from './Deust';
import { DoctoratMedecine } from './DoctoratMedecine';
import { Dts } from './Dts';
import { Dut } from './Dut';
import { Licence } from './Licence';
import { LicencePro } from './LicencePro';
import { Master } from './Master';
import { MasterPro } from './MasterPro';
import { MasterSt } from './MasterSt';

export { CandidatParcours } from './CandidatParcours';
export { ParcoursMiniHeader } from './ParcoursMiniHeader';
export { default as HeaderItem } from '../HeaderItem';

export {
  Bac,
  Bts,
  CIngenieur,
  Deug,
  Deust,
  DoctoratMedecine,
  Dts,
  Dut,
  Licence,
  LicencePro,
  Master,
  MasterPro,
  MasterSt,
};

export function DiplomaByType({ type }: { type: string }) {
  let decoded = type;
  try {
    decoded = decodeURIComponent(type);
  } catch {
    decoded = type;
  }

  switch (decoded) {
    case DiplomeType.BAC:
      return <Bac />;
    case DiplomeType.BTS:
      return <Bts />;
    case DiplomeType.CI:
      return <CIngenieur />;
    case DiplomeType.DEUG:
      return <Deug />;
    case DiplomeType.DEUST:
      return <Deust />;
    case DiplomeType.DOCTORATE_EN_MEDICINE:
      return <DoctoratMedecine />;
    case DiplomeType.DTS:
      return <Dts />;
    case DiplomeType.DUT:
      return <Dut />;
    case DiplomeType.LICENCE:
      return <Licence />;
    case DiplomeType.LICENCE_PROFESSIONNELLE:
      return <LicencePro />;
    case DiplomeType.MASTER:
      return <Master />;
    case DiplomeType.MASTER_SPECIALISE:
      return <MasterPro />;
    case DiplomeType.MASTER_EN_SCIENCE_TECHNIQUE:
      return <MasterSt />;
    default:
      return null;
  }
}
