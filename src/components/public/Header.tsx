'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n';
import styles from './header.module.css';

export function Header() {
  const { t, lang, setLang, langs } = useTranslation();

  return (
    <nav className={`navbar navbar-expand-lg navbar-light bg-light shadow ${styles.root}`}>
      <div className="container">
        <a className="navbar-brand" href="">
          <img
            className="img-fluid img-thumbnail"
            src="/assets/images/usmba-logo.png"
            width={180}
            height={40}
            alt="université sidi mohammed ben abdellah"
            srcSet=""
          />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarResponsive"
          aria-controls="navbarResponsive"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarResponsive">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item dropdown">
              <a
                className="text-color nav-link dropdown-toggle"
                href="#ced"
                id="poles_doctorales"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <span className="display-15"> {t('home.Pole_doctorat')}</span>
              </a>
              <ul className="dropdown-menu" aria-labelledby="poles_doctorales">
                <li>
                  <Link className="dropdown-item text-color" href="/home/description">
                    Description
                  </Link>
                </li>
                <li>
                  <a className="dropdown-item text-darkblue" href="#ced">
                    Centre D'Etudes Docotrales
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <a className="nav-link text-color " href="#labo">
                {t('home.laboratoire_recherche')}
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-color">{t('home.formation_doctorale')}</a>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle brand-primary text-color "
                href="#"
                id="reglements"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {t('home.Reglement_candidature')}
              </a>
              <ul className="dropdown-menu" aria-labelledby="reglements">
                <li>
                  <a className="dropdown-item text-darkblue" href="reglement/">
                    Charte de Doctorat
                  </a>
                </li>
                <li>
                  <a className="dropdown-item text-darkblue" href="reglement/postule">
                    Comment Candidater
                  </a>
                </li>
                <li>
                  <a
                    style={{ visibility: 'hidden' }}
                    className="dropdown-item text-darkblue"
                    href="/home/candidat/pre-register"
                  >
                    Candidater
                  </a>
                </li>

                <li>
                  <a className="dropdown-item text-color">guide</a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-color fw-bold" href="/home/connexion">
                {t('home.connecter')}
              </Link>
            </li>

            <li className="nav-item d-flex justify-content-center align-items-center">
              <select
                className="form-control form-control-sm"
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
              >
                {langs.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
