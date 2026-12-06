'use client';

import { useEffect, useState } from 'react';
import type { Laboratoire } from '@/models/Laboratoire';
import { getLabos } from '@/services/public/http';
import styles from './laboratoires.module.css';

export function Laboratoires() {
  const [laboratoires, setLaboratoires] = useState<Laboratoire[]>([]);

  useEffect(() => {
    getLabos()
      .then((res) => {
        setLaboratoires(res.results);
      })
      .catch(() => {});
  }, []);

  return (
    <div
      id="carouselExampleCaptions"
      className="carousel slide m-3"
      data-bs-ride="carousel"
    >
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon text-primary" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden text-primary">Next</span>
      </button>
      <h3 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3">
        Laboratoires de recherche a l'USMBA
      </h3>

      <div className="carousel-inner">
        {laboratoires.map((labo, i) => {
          const sliderClass = `${i === 0 ? 'active' : ''} ${
            i === laboratoires.length - 1 ? 'lastactive' : ''
          } ${i % 2 === 0 ? 'even' : 'odd'}`;
          return (
            <div key={labo.idLaboratoire} className={`carousel-item ${sliderClass}`}>
              <img
                src="/assets/images/labo/pic4.png"
                style={{ height: '73vh' }}
                className="d-block shadow w-100 img-thumbnail img-bordered"
                alt="/assets/images/labo/pic4.png"
              />
              <div className="carousel-caption d-none d-md-block">
                <p className="bg-white mt-3 my-3 border-start border-end border-primary border-3 text-start p-3 rounded text-color text-center fs-3">
                  <span className={styles.bgColor}>{labo.initialLabo}</span>
                  {labo.nomLaboratoire}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
