'use client';

import styles from './details.module.css';

export default function DescriptionPage() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-lg-6 col-md-6 col-sm-12">
          <img
            className="shadow rounded"
            src="/assets/images/description/USMBA.jpeg"
            alt=""
          />
        </div>

        <div className="col-lg-6 col-md-6 col-sm-12 text-start">
          <p className={`mt-3 ${styles.textColor}`}>
            L’USMBA dispose d’un pôle des études doctorales constitué de trois centres
            d'études doctorales thématiques offrant des formations doctorales de haut
            niveau dans de nombreuses disciplines :
          </p>
          <ul className="list-group">
            <li className="list-group-item text-primary fw-bold">
              {' '}
              Sciences et Techniques et Sciences Médicales{' '}
            </li>
            <li className="list-group-item text-primary fw-bold"> Lettres </li>
            <li className="list-group-item text-primary fw-bold"> Sciences Humaines </li>
            <li className="list-group-item text-primary fw-bold">
              {' '}
              Arts et Sciences de l'Education
            </li>
            <li className="list-group-item text-primary fw-bold">
              {' '}
              Sciences Juridiques , Sociales et Gestion
            </li>
          </ul>
        </div>
      </div>

      <div className="row mt-5 ">
        <div className="col-6 rounded shadow">
          <table className="table table-hover">
            <thead>
              <tr>
                <th scope="col">Pole</th>
                <th scope="col">Etablissement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className="text-primary fw-bold">
                    {' '}
                    Sciences et Techniques et Sciences Médicales{' '}
                  </span>
                </td>
                <td>
                  {' '}
                  <ul className="list-group">
                    <li className="list-group-item text-primary fw-bold"> FST </li>
                    <li className="list-group-item text-primary fw-bold"> EST </li>
                    <li className="list-group-item text-primary fw-bold"> ENS</li>
                    <li className="list-group-item text-primary fw-bold"> ENSA </li>
                    <li className="list-group-item text-primary fw-bold"> FMP</li>
                    <li className="list-group-item text-primary fw-bold"> FS</li>
                    <li className="list-group-item text-primary fw-bold"> FPD</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="text-primary fw-bold">
                    {' '}
                    Lettres , Sciences Humaines et Arts et Sciences de l'Education{' '}
                  </span>
                </td>
                <td>
                  {' '}
                  <ul className="list-group">
                    <li className="list-group-item text-primary fw-bold"> ENS </li>
                    <li className="list-group-item text-primary fw-bold"> FPD </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="text-primary fw-bold">
                    Sciences Juridiques , Sociales et Gestion
                  </span>
                </td>
                <td>
                  {' '}
                  <ul className="list-group">
                    <li className="list-group-item text-primary fw-bold"> FSJES </li>
                    <li className="list-group-item text-primary fw-bold"> ENCG </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="col-6 mt-3">
          <iframe
            className="rounded shadow align-self-stretch d-flex"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13225.565669467345!2d-4.9798763!3d34.0338293!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb2267a390c6fbdf0!2sUniversit%C3%A9%20Sidi%20Mohamed%20Ben%20Abdellah!5e0!3m2!1sfr!2sma!4v1635204731311!5m2!1sfr!2sma"
            style={{ width: '100%', minWidth: '100%', minHeight: 400 }}
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}
