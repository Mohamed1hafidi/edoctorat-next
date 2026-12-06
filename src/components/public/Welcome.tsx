'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import styles from './welcome.module.css';

export function Welcome() {
  const { t } = useTranslation();

  return (
    <div className={styles.root}>
      <div
        id="header-carousel"
        className="carousel slide carousel-fade  "
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active ">
            <img className="w-100" src="/assets/images/home/welcome/usmba.jpg" alt="Image" />
            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center ">
              <div className="p-3 ">
                <h2 className={` ${styles.div1} text-white animated zoomIn`}>
                  {' '}
                  {t('home.welcome.doctorat')}
                </h2>

                <div className={styles.div2}>
                  <Link
                    href="/home/candidat/pre-register"
                    className="btn btn-outline-primary py-md-3 px-md-5 me-3 animated slideInLeft"
                  >
                    {t('home.welcome.candidater')}
                  </Link>
                  <Link
                    href="/home/connexion"
                    className="btn btn-outline-light py-md-3 px-md-5 animated slideInRight"
                  >
                    {t('home.welcome.connecter')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <img className="w-100" src="/assets/images/home/welcome/usmba2.jpg " alt="Image" />
            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
              <h2 className={` ${styles.div1} text-white animated zoomIn`}>
                {' '}
                {t('home.welcome.cycle')}{' '}
              </h2>

              <div className={styles.div2}>
                <Link
                  href="/home/candidat/pre-register"
                  className="btn btn-outline-primary py-md-3 px-md-5 me-3 animated slideInLeft"
                >
                  {' '}
                  {t('home.welcome.candidater')}
                </Link>
                <Link
                  href="/home/connexion"
                  className="btn btn-outline-light py-md-3 px-md-5 animated slideInRight"
                >
                  {t('home.welcome.connecter')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid facts mt-3 ">
        <div className="container ">
          <div className="row gx-0 shadow">
            <div className="col-lg-4 wow zoomIn" data-wow-delay="0.1s">
              <div
                className="bg-white border-bottom border-primary border-3 d-flex align-items-center justify-content-center p-4"
                style={{ height: 150 }}
              >
                <div
                  className="bg-white border border-primary d-flex align-items-center justify-content-center rounded mb-2"
                  style={{ width: 60, height: 60 }}
                >
                  <i className="bi bi-person fs-3 text-color  p-3"></i>
                </div>
                <div className="ps-4">
                  <h5 className="text-color mb-0">+ 11 000</h5>
                  <h1 className="text-color mb-0" data-toggle="counter-up">
                    {t('home.welcome.candidat')}{' '}
                  </h1>
                </div>
              </div>
            </div>
            <div className="col-lg-4 wow zoomIn" data-wow-delay="0.3s">
              <div
                className="bg-white border-bottom border-primary border-3 d-flex align-items-center justify-content-center p-4"
                style={{ height: 150 }}
              >
                <div
                  className="bg-primary d-flex align-items-center justify-content-center rounded mb-2"
                  style={{ width: 60, height: 60 }}
                >
                  <i className="bi bi-kanban fs-3 text-white"></i>
                </div>
                <div className="ps-4">
                  <h5 className="text-color mb-0">+ 3000</h5>
                  <h1 className="mb-0 text-color" data-toggle="counter-up">
                    {t('home.welcome.projet')}{' '}
                  </h1>
                </div>
              </div>
            </div>
            <div className="col-lg-4 wow zoomIn" data-wow-delay="0.6s">
              <div
                className="bg-white border-bottom border-primary border-3  d-flex align-items-center justify-content-center p-4"
                style={{ height: 150 }}
              >
                <div
                  className="bg-white border border-primary d-flex align-items-center justify-content-center rounded mb-2"
                  style={{ width: 60, height: 60 }}
                >
                  <i className="bi bi-collection fs-3 text-color p-3"></i>
                </div>
                <div className="ps-4">
                  <h5 className="text-color mb-0">20</h5>
                  <h1 className="text-color fs-1" data-toggle="counter-up">
                    {t('home.welcome.formation')}{' '}
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
