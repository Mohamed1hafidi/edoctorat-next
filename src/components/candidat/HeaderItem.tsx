'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import { useAuth } from '@/lib/auth-context';
import type { Lang } from '@/lib/i18n';

export default function HeaderItem() {
  const { t, lang, langs, setLang } = useTranslation();
  const { logout } = useAuth();

  return (
    <div className="col-12">
      <nav className="navbar navbar-expand navbar-primary bg-light border border-bottom-primary shadow">
        <div className="container-fluid">
          <Link href="/">
            <img
              src="/assets/images/usmba-logo.png"
              width="200"
              alt="USMBA"
              className="img-fluid img-thumbnail"
            />
          </Link>
        </div>

        <div className="col-4 container-fluid justify-content-around aling-items-center">
          <div className="col-1">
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
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => logout()}
          >
            <span className="font-weight-bold">
              <i className="bi bi-box-arrow-right"></i> {t('candidat.deconnexion')}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
