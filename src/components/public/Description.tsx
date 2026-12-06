'use client';

import { useTranslation } from '@/lib/i18n';
import styles from './description.module.css';

export function Description() {
  const { t } = useTranslation();

  return (
    <div className="row bg-white mt-5 shadow mb-5">
      <div
        className={`container col-md-6 col-lg-6 col-sm-12 d-flex justify-content-center align-items-center ${styles.container}`}
      >
        <img
          className="p-3 rounded"
          src="/assets/images/usmba-logo-mini.png"
          alt="université sidi mohamed ben abdellah"
          srcSet=""
        />
        <div className={styles.overlay}>
          <div className={styles.text}>
            {t('home.description.USMBA')} <br />{' '}
            <small className="text-primary text-center">
              - {t('home.description.pole_digitalisation')} -
            </small>
          </div>
        </div>
      </div>
      <div className="col-md-6 col-lg-6 col-sm-12 d-flex">
        <h5 className={`lh-base text-color ${styles.textColor}`}>
          {t('home.description.description')}
        </h5>
      </div>
    </div>
  );
}
