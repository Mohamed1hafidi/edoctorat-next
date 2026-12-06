'use client';

import { useEffect, useRef, useState } from 'react';
import { Alert, type AlertData } from '@/components/Alert';
import {
  deletePostule,
  getSelectedSubjects,
  updatePostuler,
} from '@/services/candidat/candidat-postuler';
import type { Postuler } from '@/models/Postuler';
import type { Diplome } from '@/models/Diplome';

export default function Sujets() {
  const [sujets, setSujets] = useState<Postuler[]>([]);
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [message] = useState(
    "aucun sujet n'est choisi pour le moment,les sujets choisies vont apparaitre ici"
  );
  const [NoSujets, setNoSujets] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [PROJET_THESE] = useState('dfile');
  const [ProjetTheseFileLink] = useState<string | undefined>(undefined);
  const [diplome] = useState<Diplome | undefined>(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const fileRef = useRef<File | undefined>(undefined);

  useEffect(() => {
    getSelectedSubjects().then((res) => {
      setIsFetchingItems(false);
      setSujets(res.results);
      if (res.results.length <= 0) setNoSujets((v) => !v);
    });
  }, []);

  const remove = (s: Postuler) => {
    deletePostule(s.id)
      .then(() => {
        const next = sujets.filter((x) => x !== s);
        setSujets(next);
        setAlert({
          type: 'loading',
          message: 'supprimé avec succès',
        });
        if (next.length <= 0) setNoSujets(true);
      })
      .catch(() => {
        setAlert({
          type: 'loading',
          message: 'erreur lors de la suppression',
        });
      })
      .finally(() => {
        if (sujets.length - 1 <= 0) setNoSujets(true);
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const update = (s: Postuler) => {
    setIsUpdating(true);
    const formData = new FormData();
    if (fileRef.current) {
      formData.set('pathFile', fileRef.current, fileRef.current.name);
    }

    updatePostuler(formData, s.id)
      .then(() =>
        setAlert({
          type: 'loading',
          message: "entrain d'importer",
        })
      )
      .catch(() => {
        setAlert({
          type: 'loading',
          message:
            "Une erreur s'est produite de notre côté, réessayez plus tard",
        });
      })
      .finally(() => setIsUpdating(false));
  };

  const onFileSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorText('');
    const target = event.target as HTMLInputElement;
    const files = target.files;
    if (files && files.length > 0) {
      const file = files[0];
      fileRef.current = file;
      if (file.size > 4194304) {
        fileRef.current = undefined;
        setErrorText(
          'La taille du fichier du diplome ne peut pas être supérieure à 4 Mo'
        );
        return;
      }
    }
  };

  return (
    <>
      {alert && <Alert data={alert} />}
      {isFetchingItems && (
        <div className="text-center">
          <h4>
            <img
              src="/assets/images/connexion/loading.webp"
              width="300"
              height="100"
            />
          </h4>
        </div>
      )}
      {NoSujets && (
        <p className="p-3 text-primary text-center border border-primary">
          <i className="bi bi-card-checklist"></i> {message}
        </p>
      )}
      {errorText && (
        <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3">
          {errorText}
        </h5>
      )}
      <div className="" style={{ width: '100%' }}>
        <ul className="list-group list-group-flush">
          {sujets.map((s) => (
            <li
              className="card list-group-item my-3 shadow border border-primary"
              key={s.id}
            >
              <p>
                <span className="fs-6 fw-bold text-primary">
                  Sujet | Axe | Thème :{' '}
                </span>{' '}
                {s.sujet.titre}
              </p>
              <p>
                {' '}
                <span className="fs-6 fw-bold text-primary">
                  Professeur :{' '}
                </span>{' '}
                {s.sujet.professeur.prenom} {s.sujet.professeur.nom}
              </p>
              {s.pathFile && (
                <p className="fs-bold">
                  {' '}
                  <span className="fs-6 fw-bold text-primary">
                    projet de thèse importé :{' '}
                  </span>{' '}
                  {s.pathFile.substring(s.pathFile.lastIndexOf('/') + 1)}
                </p>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  update(s);
                }}
              >
                <div className="border p-1 d-flex justify-content-between align-items-center">
                  <p className="fs-bold text-danger">
                    importer votre projet de thèse :
                  </p>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={onFileSelected}
                  />
                  <button className="btn btn-primary m-1" type="submit">
                    confirmer
                  </button>
                </div>
              </form>

              <button className="my-3 btn btn-primary" onClick={() => remove(s)}>
                <i className="bi bi-trash3-fill fs-23 text-white text-primary"></i>{' '}
                supprimer de mes choix{' '}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
