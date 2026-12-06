'use client';

import { useTranslation } from '@/lib/i18n';
import styles from './conseils.module.css';

export function Conseils() {
  const { t } = useTranslation();

  return (
    <div className={styles.root}>
      <div className="col-md-12 text-darkblue text-center heading-bx">
        <h3 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3">
          {t('home.conseils.conseils')}
        </h3>
      </div>
      <div
        id="carouselExampleCaptions"
        className="carousel slide ms-5 me-5"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="3"
            aria-label="Slide 4"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="4"
            aria-label="Slide 5"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="5"
            aria-label="Slide 6"
          ></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className={`carousel-caption d-md-block text-dark rounded ${styles.i}`}>
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" />
              <h5>{t('home.conseils.titre1')}</h5>
              <p>{t('home.conseils.text1')}</p>
            </div>
          </div>

          <div className="carousel-item">
            <div className={`carousel-caption d-md-block text-dark rounded ${styles.i}`}>
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" />
              <h5>{t('home.conseils.titre2')}</h5>
              <p>{t('home.conseils.text2')}</p>
            </div>
          </div>

          <div className="carousel-item">
            <div className={`carousel-caption d-md-block text-dark rounded ${styles.i}`}>
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" />
              <h5>{t('home.conseils.titre3')}</h5>
              <p>{t('home.conseils.text3')}</p>
            </div>
          </div>
          <div className="carousel-item">
            <div className={`carousel-caption d-md-block text-dark rounded ${styles.i}`}>
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" />
              <h5 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3">
                {t('home.conseils.titre4')}
              </h5>
              <p>{t('home.conseils.text4')}</p>
            </div>
          </div>
          <div className="carousel-item">
            <div className={`carousel-caption d-md-block text-dark rounded ${styles.i}`}>
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" />
              <h5>{t('home.conseils.titre5')}</h5>
              <p>{t('home.conseils.text5')}</p>
            </div>
          </div>
          <div className="carousel-item">
            <div className={`carousel-caption d-md-block text-dark rounded ${styles.i}`}>
              <img src="/assets/images/conseils/color-background.jpg" alt="" srcSet="" />
              <h5 className="text-color bg-white mt-3 my-3 border-start border-primary border-3 mt-3 text-start p-3">
                {t('home.conseils.titre6')}
              </h5>
              <p>{t('home.conseils.text6')}</p>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}
