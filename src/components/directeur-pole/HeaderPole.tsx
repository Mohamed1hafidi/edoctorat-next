'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import styles from './header-pole.module.css';

const links = [
  { href: '/pole/sujets', label: 'Sujets' },
  { href: '/pole/candidat', label: 'Candidats' },
  { href: '/pole/commission', label: 'Commissions' },
  { href: '/pole/calendrier', label: 'Calendrier' },
  { href: '/pole/communiquer', label: 'Communiquer' },
  { href: '/pole/inscription', label: 'Inscription' },
];

export default function HeaderPole() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <div className={styles.root}>
      <div className="container-fluid">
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
              <img
                className="img-thumbnail mx-3"
                src="/assets/images/unknown_pic.jpg"
                alt="image prof"
                width="50"
                height="50"
              />
              <div className="d-flex justify-content-center align-items-center ">
                <span className="text-start"></span>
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

      <div className="d-flex justify-content-center align-items-center border border-primary">
        <nav className="navbar navbar-expand-lg navbar-light text-primary">
          <div className="container-fluid">
            <button
              className="navbar-toggler mb-3"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNavAltMarkup"
              aria-controls="navbarNavAltMarkup"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse " id="navbarNavAltMarkup">
              <div className="navbar-nav">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`btn btn-outline-primary mx-3${
                      pathname === link.href ? ' active' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
