'use client';

import { useEffect, useState } from 'react';
import type { FormationDoctorale } from '@/models/FormationDoctorale';
import { getForms } from '@/services/public/http';

export function Formations() {
  const [formations, setFormations] = useState<FormationDoctorale[]>([]);

  useEffect(() => {
    getForms()
      .then((res) => {
        setFormations(res.results);
      })
      .catch(() => {});
  }, []);

  return (
    <div
      id="carouselExampleCaptions"
      className="carousel slide m-3"
      data-bs-ride="carousel"
    >
      <h3 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3">
        Formations Doctorales a l'USMBA
      </h3>

      <div className="carousel-inner">
        {formations.map((formation, i) => {
          const sliderClass = `${i === 0 ? 'active' : ''} ${
            i === formations.length - 1 ? 'lastactive' : ''
          } ${i % 2 === 0 ? 'even' : 'odd'}`;
          return (
            <div key={formation.id} className={`carousel-item ${sliderClass}`}>
              <img
                src="/assets/images/conseils/color-background.jpg"
                style={{ height: '73vh' }}
                className="d-block shadow w-100 img-thumbnail img-bordered"
                alt="/assets/images/labo/pic4.png"
              />
              <div className="carousel-caption d-none d-md-block">
                <p className="bg-white mt-3 my-3 border-start border-end border-primary border-3 text-start p-3 rounded text-color text-center fs-3">
                  <span className="bg-color">{formation.titre}</span>{' '}
                  <span className="bg-primary text-light m-1 p-1 border border-radius">
                    {formation.initiale}
                  </span>
                </p>
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon text-primary" aria-hidden="true"></span>
                <span className="text-white fw-bold fs-23 p-3 btn btn-primary">&lt;</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="text-white fw-bold fs-23 p-3 btn btn-primary">&gt;</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
