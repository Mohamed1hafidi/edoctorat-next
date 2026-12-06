'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './directeur-ced-options.module.css';

const links = [
  { href: '/ced/sujetced', label: 'Sujets' },
  { href: '/ced/candidatced', label: 'Candidats' },
  { href: '/ced/commissionced', label: 'Commissions' },
  { href: '/ced/resultatced', label: 'Resultats' },
];

export default function DirecteurCedOptions() {
  const pathname = usePathname();

  return (
    <div
      className={`d-flex justify-content-center align-items-center border border-primary ${styles.root}`}
    >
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
  );
}
