'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import swal from 'sweetalert';
import type { Diplome } from '@/models/Diplome';
import { TypeAnnexeEnum } from '@/enums/TypeAnnexeEnum';
import {
  addDiplome,
  deleteDiplome,
  getDiplomes,
  updateDiplome,
} from '@/services/candidat/candidat-parcours';
import { getCountries } from '@/services/candidat/countries';

export type DiplomaFormValues = {
  intitule: string;
  type: string;
  dateCommission: string;
  pays: string;
  ville: string;
  province: string;
  mention: string;
  etablissement: string;
  specialite: string;
  moyen_generale: string;
};

const ERROR_TEXT =
  "Une erreur s'est produite de notre côté, réessayez plus tard.";

function emptyValues(type: string): DiplomaFormValues {
  return {
    intitule: type,
    type,
    dateCommission: '',
    pays: '',
    ville: '',
    province: '',
    mention: '',
    etablissement: '',
    specialite: '',
    moyen_generale: '',
  };
}

function fileName(pathFile: string): string {
  return pathFile.substring(pathFile.lastIndexOf('/') + 1);
}

function filled(value: string | number | undefined | null): boolean {
  return value !== undefined && value !== null && String(value).trim() !== '';
}

export function useDiplomaForm(type: string) {
  const [form, setForm] = useState<DiplomaFormValues>(() => emptyValues(type));
  const [countries, setCountries] = useState<{ country: string }[]>([]);
  const [diplome, setDiplome] = useState<Diplome | undefined>(undefined);
  const [exists, setExists] = useState(false);
  const [isFetchingInfo, setIsFetchingInfo] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorText, setErrorText] = useState<string | undefined>(undefined);
  const [diplomeFileLink, setDiplomeFileLink] = useState<string | undefined>(
    undefined
  );
  const [releveFileLink, setReleveFileLink] = useState<string | undefined>(
    undefined
  );
  const [diplomeFile, setDiplomeFile] = useState<File | null>(null);
  const [releveFile, setReleveFile] = useState<File | null>(null);

  useEffect(() => {
    let cancelled = false;
    getCountries()
      .then((res: any) => {
        if (!cancelled) setCountries(res?.data ?? []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setForm(emptyValues(type));
    setDiplome(undefined);
    setExists(false);
    setDiplomeFileLink(undefined);
    setReleveFileLink(undefined);
    setDiplomeFile(null);
    setReleveFile(null);
    setIsFetchingInfo(true);

    getDiplomes(type)
      .then((found) => {
        if (cancelled) return;
        const d = found as Diplome | undefined;
        if (!d) return;
        setDiplome(d);
        setExists(true);
        setForm((prev) => ({
          ...prev,
          dateCommission: d.dateCommission ?? '',
          pays: d.pays ?? '',
          ville: d.ville ?? '',
          province: d.province ?? '',
          mention: d.mention ?? '',
          etablissement: d.etablissement ?? '',
          specialite: d.specialite ?? '',
          moyen_generale:
            d.moyen_generale !== undefined && d.moyen_generale !== null
              ? String(d.moyen_generale)
              : '',
        }));
        d.annexes?.forEach((annexe) => {
          if (annexe.typeAnnexe === TypeAnnexeEnum.DIPLOME) {
            setDiplomeFileLink(fileName(annexe.pathFile));
          } else if (annexe.typeAnnexe === TypeAnnexeEnum.RELEVE) {
            setReleveFileLink(fileName(annexe.pathFile));
          }
        });
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setIsFetchingInfo(false);
      });

    return () => {
      cancelled = true;
    };
  }, [type]);

  const setField = useCallback(
    (key: keyof DiplomaFormValues, value: string) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const onFileSelected = useCallback(
    (event: ChangeEvent<HTMLInputElement>, which: 'dfile' | 'rfile') => {
      setErrorText(undefined);
      const target = event.target;
      const files = target.files;
      if (files && files.length > 0) {
        const file = files[0];
        if (file.size > 4194304) {
          if (which === 'dfile') {
            setDiplomeFile(null);
            target.value = '';
            setErrorText(
              'La taille du fichier du diplome ne peut pas être supérieure à 4 Mo'
            );
          } else {
            setReleveFile(null);
            target.value = '';
            setErrorText(
              'La taille du fichier du releve ne peut pas être supérieure à 4 Mo'
            );
          }
          return;
        }
        if (which === 'dfile') setDiplomeFile(file);
        else setReleveFile(file);
      }
    },
    []
  );

  const needFiles = !exists;
  const isValid =
    filled(form.intitule) &&
    filled(form.type) &&
    filled(form.dateCommission) &&
    filled(form.pays) &&
    filled(form.ville) &&
    filled(form.province) &&
    filled(form.mention) &&
    filled(form.etablissement) &&
    filled(form.specialite) &&
    filled(form.moyen_generale) &&
    (!needFiles || diplomeFile !== null) &&
    (!needFiles || releveFile !== null);

  const onSubmit = useCallback(
    async (event?: FormEvent) => {
      if (event) event.preventDefault();
      setIsUpdating(true);
      const formData = new FormData();
      formData.append('intitule', form.intitule);
      formData.append('type', form.type);
      formData.append('dateCommission', form.dateCommission);
      formData.append('pays', form.pays);
      formData.append('ville', form.ville);
      formData.append('province', form.province);
      formData.append('mention', form.mention);
      formData.append('etablissement', form.etablissement);
      formData.append('specialite', form.specialite);
      formData.append('moyen_generale', form.moyen_generale);
      if (diplomeFile) formData.append('diplomeFile', diplomeFile);
      if (releveFile) formData.append('releveFile', releveFile);

      try {
        if (!exists) {
          await addDiplome(formData);
        } else if (diplome) {
          await updateDiplome(formData, diplome.id);
        }
        swal({ icon: 'success' } as any);
      } catch {
        setErrorText(ERROR_TEXT);
      } finally {
        setIsUpdating(false);
      }
    },
    [form, diplomeFile, releveFile, exists, diplome]
  );

  const onDelete = useCallback(async () => {
    if (!diplome) return;
    if (window.confirm('vous etes sure de supprimer ' + diplome.intitule)) {
      try {
        await deleteDiplome(diplome.id);
      } catch {
        /* ignore */
      }
    }
  }, [diplome]);

  return {
    form,
    countries,
    isFetchingInfo,
    isUpdating,
    errorText,
    diplomeFileLink,
    releveFileLink,
    isValid,
    setField,
    onFileSelected,
    onSubmit,
    onDelete,
  };
}
