'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import styles from './header-prof.module.css';

export default function HeaderProf() {
  const { user, logout } = useAuth();

  return (
    <div className={`container-fluid ${styles.root}`}>
      <nav className="navbar navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand">
            <img
              className="img-fluid img-thumbnail"
              src="/assets/images/usmba-logo.png"
              width="180"
              height="40"
              alt=""
            />
          </a>
          <div className="d-flex justify-content-around align-items-center w-70">
            <div className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle text-primary fs-bold"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img
                  className="img-thumbnail mx-3"
                  src={
                    user?.pathPhoto
                      ? user.pathPhoto
                      : '/assets/images/unknown_pic.jpg'
                  }
                  alt="image prof"
                  width="50"
                  height="50"
                />
              </a>
              <ul className="dropdown-menu" aria-labelledby="poles_doctorales">
                <li>
                  <a className="dropdown-item text-darkblue">directeur pole</a>
                </li>
                <li>
                  <Link href="/labo" className="dropdown-item text-darkblue">
                    directeur laboratoire
                  </Link>
                </li>
                <li>
                  <a className="dropdown-item text-darkblue">
                    directeur centre d&apos;études doctorales{' '}
                  </a>
                </li>
              </ul>
            </div>

            <div className="d-flex justify-content-center align-items-center">
              <span className="text-start">
                {user?.prenom} {user?.nom}
              </span>
            </div>

            <button
              className="btn btn-primary btn-sm mx-3"
              type="button"
              onClick={() => logout()}
            >
              <i className="bi bi-box-arrow-right"></i>
              deconnexion
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
