'use client';

import styles from './footer-pole.module.css';

export default function FooterPole() {
  return (
    <footer
      className={`d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top ${styles.root}`}
    >
      <div className="col-md-4 d-flex align-items-center">
        <a
          href="/"
          className="mb-3 me-2 mb-md-0 text-muted text-decoration-none lh-1"
        >
          <img
            className="bi"
            src="/static/assets/images/logo-mini.png"
            alt=""
            width="30"
            height="30"
          />
        </a>
        <span className="text-muted">Ac 2021 USMBA, PA&apos;le Digitalisation.</span>
      </div>
    </footer>
  );
}
