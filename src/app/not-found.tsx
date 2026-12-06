import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page-wrap d-flex flex-row align-items-center mt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <span className="display-1 h1 d-block text-primary fw-bold d-6">404</span>
            <div className="mb-4 lead fw-bold text-primary">
              La page que vous cherchez n&apos;existe pas
            </div>
            <Link href="/home/infos" className="btn btn-outline-primary">
              revenez vers l&apos;accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
