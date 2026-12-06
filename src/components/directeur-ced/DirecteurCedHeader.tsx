'use client';

import { useAuth } from '@/lib/auth-context';
import styles from './directeur-ced-header.module.css';

export default function DirecteurCedHeader() {
  const { logout } = useAuth();

  return (
    <div className={`container-fluid ${styles.root}`}>
      <div className="row p-3 ">
        <div className="d-flex col col-sm-1 col-md-10 col-lg-10">
          <img
            className="img-fluid"
            src="/assets/images/usmba-logo.png"
            width="180"
            height="40"
            alt=""
          />
        </div>

        <div className="col col-sm-11 col-md-2 col-lg-2">
          <div className="d-flex flex-wrap justify-content-between align-items-center">
            <img
              className="img-thumbnail"
              src="/assets/images/test_purposes.jpg"
              width="40"
              height="40"
              alt=""
            />

            <button
              className="btn btn-primary btn-sm"
              type="button"
              onClick={() => logout()}
            >
              deconnexion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
