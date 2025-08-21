
import React from "react";
import { Link } from "react-router-dom";
const Pfooter = ()=>{
    return(
        <>
        <div className="footer py-3 bg-primary text-white border-top border-variant-default">
          <div className="container">
            <div className="row">
              <div className="col p-3">
                <div className="d-flex text-center justify-content-center align-items-center">
                  <p className="copyright pb-0 mb-0">
                    Copyrights © 2023. All rights reserved by MaattiLinks |
                    Designed &amp; Developed By -{" "}
                    <Link to="https://sdmipl.com" target="_blank">
                      Sion Datamatics India Pvt. Ltd.
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </>
    )
};
export default Pfooter