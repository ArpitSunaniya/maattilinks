import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
function Home() {
  return (
    <>
      <Helmet>
        <title>MaattiLinks</title>
        <meta name="description" content="Get info for all your jobs" />
        <meta name="keywords" content="Maattilinks , Jobs" />
      </Helmet>

      <div className="main">
        {/*hero section start*/}
        <section
          className="section pt-9 pb-9 section-header text-white gradient-overly-right-color"
          style={{
            background:
              'url("assets/img/hero-bg10.jpg")no-repeat center center / cover',
          }}
        >
          <div className="container">
            <div className="row">
              <div className="col-md-7 col-lg-6">
                <div className="hero-slider-content">
                  <span className=" display-3 text-uppercase">
                    <h1>Maatti Links Global Private Limited</h1>
                  </span>
                  <h2 className="display-7">
                    Your Most Trusted Business Partner
                  </h2>
                  <Link
                    to="/user-registration"
                    className="btn btn-secondary right-margin"
                  >
                    Apply Now
                  </Link>
                  <Link to="/contact" className="btn btn-primary custom-color">
                    Get In Touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*hero section end*/}
        {/*promo section start*/}

        <section className="section section-sm pb-0 mt-n8 z-5 position-relative">
          <div className="container">
            <div className="row ">
              <div className="col-md-6 col-lg-3 mb-md-3 mb-4 mb-lg-0">
                <div className="single-promo-block promo-hover-bg-1 hover-image shadow rounded-custom bg-white single-b">
                  <div className="icon icon-lg text-primary">
                    <img src="assets/icons/mining.png" alt="Minigimg" />
                  </div>
                  <div className="promo-block-content">
                    <h5>Mining &amp; Crushing industry</h5>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-md-3 mb-4 mb-lg-0">
                <div className="single-promo-block promo-hover-bg-3 hover-image shadow rounded-custom bg-white single-b">
                  <div className="icon icon-lg text-primary">
                    <img src="assets/icons/fabric.png" alt="textileimg" />
                  </div>
                  <div className="promo-block-content">
                    <h5>Textile Industry</h5>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-md-3 mb-4 mb-lg-0">
                <div className="single-promo-block promo-hover-bg-3 hover-image shadow rounded-custom bg-white single-b">
                  <div className="icon icon-lg text-primary">
                    <img
                      src="assets/icons/car-repair.png"
                      alt="automobileimg"
                    />
                  </div>
                  <div className="promo-block-content">
                    <h5>Automobile Industry</h5>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-md-3 mb-4 mb-lg-0">
                <div className="single-promo-block promo-hover-bg-3 hover-image shadow rounded-custom bg-white single-b">
                  <div className="icon icon-lg text-primary">
                    <img src="assets/icons/logistics.png" alt="logistic img" />
                  </div>
                  <div className="promo-block-content">
                    <h5>Logistics &amp; Facilities Management</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*promo section end*/}
        {/*about section start*/}
        <section className="section section-lg  ">
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-md-12 col-lg-6 mb-4 mb-md-4 mb-lg-0">
                <div className="card bg-primary position-relative  shadow-lg fancy-radius p-3">
                  <div className="dot-shape-top position-absolute">
                    <img
                      src="assets/img/color-shape.svg"
                      alt="dot"
                      className="img-fluid"
                    />
                  </div>
                  <img
                    className="fancy-radius img-fluid"
                    src="assets/img/about-us-2.jpg"
                    alt="modern desk"
                  />
                  <div className="dot-shape position-absolute bottom-0">
                    <img src="assets/img/dot-shape.png" alt="dot" />
                  </div>
                </div>
              </div>
              <div className="col-md-12 col-lg-5">
                <div className="video-promo-content">
                  <h2>Total Solutions for Manpower Hiring </h2>
                  <p className="lead">
                    If "Maatti Links" is a company that provides manpower hiring
                    services, it would typically involve helping businesses find
                    suitable candidates for various job positions.
                  </p>
                  <ul className="list-unstyled tech-feature-list">
                    <li className="py-1">
                      <span className="icon icon-xs mr-2 text-secondary">
                        {" "}
                        <i className="ti-control-forward" />
                      </span>
                      <strong /> Mining &amp; Crushing industry
                    </li>
                    <li className="py-1">
                      <span className="icon icon-xs mr-2 text-secondary">
                        {" "}
                        <i className="ti-control-forward" />
                      </span>
                      <strong />
                      Textile Industry
                    </li>
                    <li className="py-1">
                      <span className="icon icon-xs mr-2 text-secondary">
                        {" "}
                        <i className="ti-control-forward" />
                      </span>
                      <strong /> Automobile Industry
                    </li>
                    <li className="py-1">
                      <span className="icon icon-xs mr-2 text-secondary">
                        {" "}
                        <i className="ti-control-forward" />
                      </span>
                      <strong /> Logistics &amp; Facilities Management
                    </li>
                  </ul>
                  <Link to="/service" className="btn btn-primary  mt-3">
                    View Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*about section end*/}
        {/*services section start*/}
        <section className="section services-section ptb-100 bg-soft">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="section-heading text-center mb-5">
                  <h2>We Provide Mining &amp; Crushing industry</h2>
                  <p className="lead">
                    This could include exploration, drilling, excavation, and
                    extraction of valuable minerals or resources from the
                    Earth's crust.
                  </p>
                  <p className="lead">
                    {" "}
                    This involves the process of breaking down large rocks or
                    minerals into smaller pieces through mechanical means. This
                    crushed material can then be used for various purposes, such
                    as construction, manufacturing, or further processing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/*scroll bottom to top button start*/}
          <button className="scroll-top scroll-to-target" data-target="html">
            <span className="fas fa-hand-point-up" />
          </button>
          {/*scroll bottom to top button end*/}
        </section>
      </div>
    </>
  );
}

export default Home;
