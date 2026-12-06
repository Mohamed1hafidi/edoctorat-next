'use client';

import HeaderItem from './HeaderItem';
import SideCompte from './SideCompte';

export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HeaderItem />

      <div className="container-fluid mt-5">
        <div className="row">
          <SideCompte />
          <div className="col col-sm-6 col-lg-9">{children}</div>
        </div>
      </div>
    </>
  );
}
