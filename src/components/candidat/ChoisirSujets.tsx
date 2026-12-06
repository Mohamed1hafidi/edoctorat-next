'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Alert, type AlertData } from '@/components/Alert';
import { OffsetPagination } from '@/components/OffsetPagination';
import {
  deletePostule,
  getPublishedSubjects,
  getSelectedSubjects,
  postuler,
} from '@/services/candidat/candidat-postuler';
import { getConfigInfo } from '@/services/candidat/candidat';
import { useTranslation } from '@/lib/i18n';
import type { Postuler } from '@/models/Postuler';
import type { Sujet } from '@/models/Sujet';
import type Config from '@/models/Config';

export default function ChoisirSujets() {
  const { t } = useTranslation();
  const [sujets, setSujets] = useState<Sujet[]>([]);
  const [labo, setLabo] = useState('');
  const [formationDotorale, setFormationDotorale] = useState('');
  const [sujet, setSujet] = useState('');
  const [page] = useState(1);
  const [config, setConfig] = useState<Config | undefined>(undefined);
  const [maxSujets, setMaxSujets] = useState<number | undefined>(0);
  const [itemsCount, setItemsCount] = useState<number | undefined>(undefined);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [selectedSubjectsId, setSelectedSubjectsId] = useState<number[]>([]);
  const [alert, setAlert] = useState<AlertData | undefined>(undefined);
  const [postules, setPostules] = useState<Postuler[]>([]);
  const [nbrSujets, setNbrSujets] = useState(0);

  const getPublishedSujets = () => {
    getPublishedSubjects()
      .then((res) => {
        setSujets(res.results);
        setItemsCount(res.count);
        setIsFetchingItems(false);
      })
      .catch(() => {
        setIsFetchingItems(false);
      });
  };

  const loadSelectedSubjects = () => {
    getSelectedSubjects()
      .then((d) => {
        d.results.forEach((p) => {
          setPostules((prev) => [...prev, p]);
          setSelectedSubjectsId((prev) => [...prev, p.sujet.id]);
        });
      })
      .catch(() => {});
  };

  const getConfig = () => {
    getConfigInfo()
      .then((res) => {
        setConfig(res);
        setMaxSujets(res.max_sujet_postuler);
      })
      .catch(() => {});
  };

  const init = () => {
    loadSelectedSubjects();
    getPublishedSujets();
    getConfig();

    getSelectedSubjects()
      .then((res) => {
        setNbrSujets(res.results.length);
      })
      .catch(() => {});
  };

  useEffect(() => {
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchLabo = (value: string) => {
    if (value === '') {
      init();
    } else {
      setSujets((prev) =>
        prev.filter((res) =>
          res.titre.toLocaleLowerCase().match(value.toLocaleLowerCase())
        )
      );
    }
  };

  const searchFormation = (value: string) => {
    if (value === '') {
      init();
    } else {
      setSujets((prev) =>
        prev.filter((res) =>
          res.formationDoctorale.titre
            .toLocaleLowerCase()
            .match(value.toLocaleLowerCase())
        )
      );
    }
  };

  const searchSujet = (value: string) => {
    if (value === '') {
      init();
    } else {
      setSujets((prev) =>
        prev.filter((res) =>
          res.titre.toLocaleLowerCase().match(value.toLocaleLowerCase())
        )
      );
    }
  };

  const handleAddPostule = (subjetId: number) => {
    setSelectedSubjectsId((prev) => [...prev, subjetId]);
    setAlert({
      type: 'loading',
      message: 'Entrain de postuler pour le sujet',
    });
    postuler(subjetId)
      .then((f) => {
        if (f) {
          setPostules((prev) => [...prev, f as Postuler]);
          setAlert({
            type: 'success',
            message: 'Sujet postuler avec success',
          });
          setNbrSujets((n) => n + 1);
        } else {
          setAlert({
            type: 'error',
            message: 'Error',
          });
        }
      })
      .then(() => {
        setTimeout(() => setAlert(undefined), 3000);
      });
  };

  const handleDeletePostule = (index: number, subjetId: number) => {
    setSelectedSubjectsId((prev) => prev.filter((_, i) => i !== index));
    setAlert({
      type: 'loading',
      message: "Entrain d'enlever le sujet choisi",
    });
    let selected: Postuler | undefined;
    let pindex = -1;
    postules.every((p, i) => {
      if (p.sujet.id === subjetId) {
        selected = p;
        pindex = i;
      }
      return p.sujet.id !== subjetId;
    });
    if (selected) {
      deletePostule(selected.id)
        .then((d) => {
          if (d) {
            setPostules((prev) => {
              const copy = [...prev];
              copy.splice(pindex, 1);
              return copy;
            });
            setAlert({
              type: 'success',
              message: 'Sujet choisi enlever avec success',
            });
            setNbrSujets((n) => n - 1);
          } else {
            setAlert({
              type: 'error',
              message: "Erreur d'opération. Réessayez plus tard",
            });
          }
        })
        .finally(() => {
          setTimeout(() => setAlert(undefined), 3000);
        });
    } else {
      setAlert(undefined);
    }
  };

  const onSelectSubjet = (
    event: React.ChangeEvent<HTMLInputElement>,
    subjetId: number
  ) => {
    const target = event.target as HTMLInputElement;
    const index = selectedSubjectsId.indexOf(subjetId);
    if (!target.checked) {
      if (index > -1) {
        handleDeletePostule(index, subjetId);
        return;
      }
    }
    if (selectedSubjectsId.length >= (maxSujets as number)) return;
    if (index > -1) return;
    handleAddPostule(subjetId);
  };

  const onIndexChange = (offset: number) => {
    if (isFetchingItems) return;
    setIsFetchingItems(true);
    getPublishedSubjects(offset)
      .then((d) => {
        setSujets(d.results);
      })
      .finally(() => setIsFetchingItems(false));
  };

  return (
    <>
      {alert && <Alert data={alert} />}
      {isFetchingItems && (
        <div>
          <h4>
            <img
              src="/assets/images/connexion/loading.webp"
              width="300"
              height="100"
            />
          </h4>
        </div>
      )}
      {!isFetchingItems && (
        <div className="p-1">
          <Link
            href="/candidat/sujets_choisies"
            className="btn btn-primary"
          >
            <i className="bi bi-cart"></i>
            <span className="badge badge-light">{nbrSujets} Sujets</span>
          </Link>
        </div>
      )}
      <ol className="list-group list-group-flush">
        <li className="list-group-item">
          {t('candidat.postuler_details.conseil_1')}
        </li>
        <li className="list-group-item">
          {t('candidat.postuler_details.conseil_2')}
        </li>
        <li className="list-group-item">
          {t('candidat.postuler_details.conseil_3')}
        </li>
      </ol>

      <div className="col-12 mt-5">
        <div className="d-flex justify-content-between align-items-center my-3">
          <div className="col-3">
            <input
              className="form-control"
              type="text"
              name=""
              value={labo}
              onChange={(e) => {
                setLabo(e.target.value);
                searchLabo(e.target.value);
              }}
              pattern="[0-9]*(\.[0-9]+)?"
              placeholder="par labo"
            />
          </div>

          <div className="col-3">
            <input
              className="form-control"
              type="text"
              name=""
              value={sujet}
              onChange={(e) => {
                setSujet(e.target.value);
                searchSujet(e.target.value);
              }}
              pattern="[0-9]*(\.[0-9]+)?"
              placeholder="par sujet"
            />
          </div>

          <div className="col-3">
            <input
              className="form-control"
              type="text"
              name=""
              value={formationDotorale}
              onChange={(e) => {
                setFormationDotorale(e.target.value);
                searchFormation(e.target.value);
              }}
              pattern="[0-9]*(\.[0-9]+)?"
              placeholder="par formation doctorale"
            />
          </div>
        </div>

        <table className="table table-responsive table-bordered">
          <thead>
            <tr className="table-primary">
              <th scope="col" className="w-7">
                action
              </th>
              <th scope="col" className="w-32">
                Laboratoire
              </th>
              <th scope="col" className="w-16">
                Prof
              </th>
              <th scope="col" className="w-20">
                Sujet
              </th>
              <th scope="col" className="w-16">
                CED
              </th>
              <th scope="col" className="w-17">
                Formation doctorale
              </th>
            </tr>
          </thead>
          {!isFetchingItems && (
            <tbody>
              {sujets.map((s) => (
                <tr key={s.id}>
                  <td>
                    <input
                      disabled={
                        selectedSubjectsId.length >= (maxSujets as number) &&
                        selectedSubjectsId.indexOf(s.id) === -1
                      }
                      className="form-check form-check-lg"
                      name="btSelectItem"
                      type="checkbox"
                      onChange={(e) => onSelectSubjet(e, s.id)}
                      checked={selectedSubjectsId.indexOf(s.id) > -1}
                    />
                  </td>
                  <td>{s.formationDoctorale.titre}</td>
                  <td>
                    {s.professeur.prenom} {s.professeur.nom}
                  </td>
                  <td>{s.titre}</td>
                  <td>{(s.formationDoctorale as any)['ced']?.['titre']}</td>
                  <td>{s.formationDoctorale.titre}</td>
                </tr>
              ))}
            </tbody>
          )}
          {isFetchingItems && (
            <div>
              <h4>
                <img
                  src="/assets/images/connexion/loading.webp"
                  width="300"
                  height="100"
                />
              </h4>
            </div>
          )}
        </table>
        {sujets.length > 0 && (
          <OffsetPagination
            itemsCount={itemsCount as number}
            itemsPerPage={50}
            onIndexChange={onIndexChange}
          />
        )}
      </div>
    </>
  );
}
