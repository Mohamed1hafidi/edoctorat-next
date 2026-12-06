'use client';

import { useEffect, useState } from 'react';
import { getCandidatInfo, getCandidatProfile } from '@/services/candidat/candidat';
import { environment } from '@/lib/environment';
import styles from './profil-candidat.module.css';

export default function ProfilCandidat() {
  const [candidat, setCandidat] = useState<any>(undefined);
  const [isFetchingInfo, setIsFetchingInfo] = useState(true);
  const [errorText] = useState('');
  const str = environment.API_URL;

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('id');
    const request = id
      ? getCandidatProfile(Number(id))
      : getCandidatInfo();

    request
      .then((res: any) => {
        setIsFetchingInfo(false);
        setCandidat(res);
        (res['diplomes'] || []).forEach((d: any) => {
          (d.annexes || []).forEach((a: any) => {
            a.pathFile = `${environment.API_URL}` + a.pathFile;
          });
        });
      })
      .catch(() => {});
  }, []);

  return (
    <div className={styles.root}>
      {isFetchingInfo && (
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

      {!isFetchingInfo && candidat && (
        <div className="row">
          {errorText && (
            <h5 className="col-sm-12 col-lg-5 text-light text-center bg-danger m-auto p-3"></h5>
          )}

          <section className="bg-white container-fluid">
            <div className="container py-5">
              <div className="row">
                <div className="col-lg-4">
                  <div className="card mb-4">
                    <div className="card-body bg-light"></div>
                    <div className="card-body text-center img">
                      <img
                        src={
                          candidat?.pathPhoto
                            ? str + candidat?.pathPhoto
                            : '/assets/images/unknown_pic.jpg'
                        }
                        alt="image candidat"
                        className="img-fluid"
                      />
                      <h5 className="my-3">
                        {candidat.prenom} {candidat.nom}
                      </h5>

                      <p className="mb-3">{candidat.email}</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-8">
                  <div className="card mb-4">
                    <div className="card-body">
                      <h3 className="mb-2">Information personelles</h3>
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="row">
                            <div className="col-sm-3">
                              <p className="mb-0">Nom</p>
                            </div>
                            <div className="col-sm-9">
                              <p className="text-muted mb-0">{candidat.nom}</p>
                            </div>
                          </div>
                          <hr />
                          <div className="row">
                            <div className="col-sm-3">
                              <p className="mb-0">prenom</p>
                            </div>
                            <div className="col-sm-9">
                              <p className="text-muted mb-0">
                                {candidat.prenom}
                              </p>
                            </div>
                          </div>

                          <hr />
                          <div className="row">
                            <div className="col-sm-3">
                              <p className="mb-0">cin</p>
                            </div>
                            <div className="col-sm-9">
                              <p className="text-muted mb-0">{candidat.cin}</p>
                            </div>
                          </div>
                          <hr />
                          <div className="row">
                            <div className="col-sm-3">
                              <p className="mb-0">cne</p>
                            </div>
                            <div className="col-sm-9">
                              <p className="text-muted mb-0">{candidat.cne}</p>
                            </div>
                          </div>

                          <hr />
                          <div className="row">
                            <div className="col-sm-3">
                              <p className="mb-0">ville</p>
                            </div>
                            <div className="col-sm-9">
                              <p className="text-muted mb-0">
                                {candidat.ville}
                              </p>
                            </div>
                          </div>
                          <hr />
                        </div>
                        <div className="col-lg-6">
                          <div className="row">
                            <div className="col-sm-4">
                              <p className="mb-0">sexe</p>
                            </div>
                            <div className="col-sm-8">
                              <p className="text-muted mb-0">
                                {candidat.sexe}
                              </p>
                            </div>
                          </div>
                          <hr />
                          <div className="row">
                            <div className="col-sm-4">
                              <p className="mb-0">Pays</p>
                            </div>
                            <div className="col-sm-8">
                              <p className="text-muted mb-0">
                                {candidat.pays}
                              </p>
                            </div>
                          </div>
                          <hr />
                          <div className="row">
                            <div className="col-sm-4">
                              <p className="mb-0">Telephone</p>
                            </div>
                            <div className="col-sm-8">
                              <p className="text-muted mb-0">
                                {candidat.telCandidat}
                              </p>
                            </div>
                          </div>
                          <hr />
                          <div className="row">
                            <div className="col-sm-4">
                              <p className="mb-0">Address</p>
                            </div>
                            <div className="col-sm-8">
                              <p className="text-muted mb-0">
                                {candidat.adresse}
                              </p>
                            </div>
                          </div>
                          <hr />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mb-4">
                    <div className="card-body">
                      <h3 className="mb-2">Diplome</h3>
                      <hr />
                      {(candidat['diplomes'] || []).map((d: any) => (
                        <div className="row" key={d.id}>
                          <div className="col-sm-3">
                            <p className="mb-0">{d.intitule}</p>
                            {(d.annexes || []).map((a: any, i: number) => (
                              <a
                                className="btn btn-outline-info mt-2 me-2"
                                key={i}
                                href={a.pathFile}
                              >
                                Telecharger {a.typeAnnexe}
                              </a>
                            ))}
                          </div>
                          <div className="col-sm-9">
                            <div className="text-muted mb-0">
                              etablissement: &quot;{d.etablissement}&quot;
                            </div>
                            <hr />
                            <div className="text-muted mb-0">
                              specialite: &quot;{d.specialite}&quot;
                            </div>
                            <hr />
                            <div className="text-muted mb-0">
                              moyen generale: {d.moyen_generale}
                            </div>
                            <hr />
                            <div className="text-muted mb-4">
                              mention: &quot;{d.mention}&quot;
                            </div>
                          </div>
                          <hr />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
