'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './options.module.css';

const links = [
  { href: '/professeur/sujetprof', label: 'Mes Sujets' },
  { href: '/professeur/candidatprof', label: 'Mes Candidats' },
  { href: '/professeur/commissionprof', label: 'Mes Commissions' },
  { href: '/professeur/resultatprof', label: 'Mes Resultats' },
  { href: '/professeur/inscritsprof', label: 'Mes inscrits' },
];

export default function Options() {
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
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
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
