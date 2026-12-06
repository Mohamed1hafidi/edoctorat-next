'use client';

import { useTranslation } from '@/lib/i18n';
import styles from './footer.module.css';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={`${styles.textColor} text-center`}>
      <div className="container p-4">
        <section className="mb-4">
          <a className="btn btn-outline-primary btn-floating m-1" href="#!" role="button">
            <i className="bi bi-youtube"></i>
          </a>

          <a className="btn btn-outline-primary btn-floating m-1" href="#!" role="button">
            <i className="bi bi-facebook"></i>
          </a>

          <a className="btn btn-outline-primary btn-floating m-1" href="#!" role="button">
            <i className="bi bi-instagram"></i>
          </a>

          <a className="btn btn-outline-primary btn-floating m-1" href="#!" role="button">
            <i className="bi bi-linkedin"></i>
          </a>
        </section>

        <section className="">
          <form action="">
            <div className="row d-flex justify-content-center">
              <div className="col-auto">
                <p className="pt-2">{t('home.footer.email_footer')}</p>
              </div>

              <div className="col-md-5 col-12">
                <div className="form-outline form-primary mb-4">
                  <input type="email" className="form-control" />
                </div>
              </div>

              <div className="col-auto">
                <button type="submit" className="btn btn-outline-primary mb-4">
                  {t('home.footer.abonnement')}
                </button>
              </div>
            </div>
          </form>
        </section>

        <section className="mb-4">
          <img src="/assets/images/usmba-logo.png" className="mb-3" width={300} height={70} />
          <p>{t('home.footer.description')}</p>
        </section>

        <section className="mt-3">
          <div className="row">
            <div className="col-4 mb-4 mb-md-0">
              <h5 className="fw-bold"> {t('home.footer.doctorat')}</h5>

              <ul className="list-group list-group-flush mt-3">
                <li className="list-group-item">
                  <a href="#!" className="nav-link text-primary">
                    {' '}
                    {t('home.footer.a_propos')}
                  </a>
                </li>

                <li className="list-group-item">
                  <a href="#!" className="nav-link text-primary">
                    FAQ
                  </a>
                </li>

                <li className="list-group-item ">
                  <a href="#!" className="nav-link text-primary">
                    {' '}
                    {t('home.footer.contact')}
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-4 mb-4 mb-md-0">
              <h5 className="fw-bold"> {t('home.footer.prof')}</h5>

              <ul className="list-group list-group-flush mt-3">
                <li className="list-group-item">
                  <a href="#!" className="nav-link text-primary">
                    {' '}
                    {t('home.footer.formation')}
                  </a>
                </li>
                <li className="list-group-item">
                  <a href="#!" className="nav-link text-primary">
                    {' '}
                    {t('home.footer.mobilite')}
                  </a>
                </li>
                <li className="list-group-item">
                  <a href="#!" className="nav-link text-primary">
                    {t('home.footer.Pole_recherche')}
                  </a>
                </li>
                <li className="list-group-item ">
                  <a href="#!" className="nav-link text-primary">
                    {t('home.footer.proc')}
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-4 mb-4 mb-md-0">
              <h5 className="fw-bold"> {t('home.footer.plus')}</h5>

              <ul className="list-group list-group-flush mt-3">
                <li className="list-group-item">
                  <a href="#!" className="nav-link text-primary">
                    {t('home.footer.Appel')}
                  </a>
                </li>
                <li className="list-group-item">
                  <a href="#!" className="nav-link text-primary">
                    {t('home.footer.cite')}
                  </a>
                </li>
                <li className="list-group-item">
                  <a href="#!" className="nav-link text-primary">
                    {t('home.footer.president')}
                  </a>
                </li>
                <li className="list-group-item ">
                  <a href="#!" className="nav-link text-primary">
                    {t('home.footer.cooperation')}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      <div className={`text-center shadow p-3 fw-bold ${styles.textColor}`}>
        ©2022 e-doctorat | Université Sidi Mohamed Ben Abdellah (USMBA)
      </div>
    </footer>
  );
}
