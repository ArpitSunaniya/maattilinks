import React from 'react'
import { Link } from 'react-router-dom';
function Footer() {
  return (
    <>
      {/*footer section start*/}
      <footer className="footer-wrap">
        <div className="footer footer-top section section-md bg-white text-Black">
          <div className="container">
            <div className="row">
              <div className="col-sm-12 col-lg-5 col-md-5 mb-4">
                <Link className="footer-brand mr-lg-5 d-flex" to="">
                
                  <img id='fmg'
                    src="/assets/img/Maattilinks.png"
                    className="mr-3"
                    alt="Footer logo"
                  />
                  {/* Maatti Links */}

                </Link>
                <p className="my-4">
                Matti Links is one of the trusted partners offering different range of services and helping organizations to reduce costs and cultivate a skilled and motivated motor force. With Matti, you can trust our experience, network, and commitment to deliver quality solutions for your business. You can book a Call with Us Now and our team will provide you with the best solution. 
                </p>
              </div>
              <div className="col-sm-12 col-lg-2 col-md-2 mb-4">
                <h5 className="mb-4">Quick Links</h5>
                <ul className="links-vertical">
                  <li>
                    <Link  to="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link  to="/about">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link  to="/contact">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link  to="/service">
                      Service
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-sm-6 col-lg-5 col-md-5 mb-4 mb-lg-0">
                <h5 className="mb-4">Contact Us</h5>
                <ul className="links-vertical">
                  <li>
                  <Link to="tel:+91 7321097777">Mobile No: +91 7321097777</Link>
                  </li>
                  <li> 
                  <Link to="mailto:maattilinksglobalpvtltd@gmail.com"> Email:Maattilinksglobal@gmail.com</Link>
                  </li>
                  <li>
                    <Link  to="#">
                    Address: 5th floor, Maya Plaza, Beside Jai Alankar Jewellers, RPS more,Bailey Road, Patna,Bihar-801503
                    </Link>
                  </li>
              
                </ul>
              </div>
            
            </div>
          </div>
        </div>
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
      </footer>
     
    </>

  )
}

export default Footer;