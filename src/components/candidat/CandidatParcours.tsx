'use client';

export default function CandidatParcours({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="container-fluid mt-5">
      <div className="row">
        <div className="col-12">
          <div className="form-card">
            <div className="row">
              <div className="col-sm-12 col-12">
                <div className="m-12">
                  <div>
                    <p className="text-primary font-weight-bold">
                      Le lien de votre CV va appraitre ici après téléchargement
                      :{' '}
                    </p>
                  </div>

                  <label
                    htmlFor="formFile"
                    className="form-label text-danger"
                  >
                    Importer votre CV:
                  </label>
                  <input
                    className="form-control btn-outline-primary"
                    type="file"
                    accept="application/pdf"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12">{children}</div>
      </div>
    </div>
  );
}
