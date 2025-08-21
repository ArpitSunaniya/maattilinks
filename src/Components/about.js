import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
function About() {
  return (
    <div>
      <>
        <Helmet>
          <title>About</title>
          <meta
            name="description"
            content="Get info for all your jobs" />
          <meta name="keywords" content="Maattilinks , Jobs" />
        </Helmet>
        {/* <!--page header section start--> */}

        <section
          className=""
          style={{
            background:
              'url("assets/img/header-bg-5.jpg")no-repeat center center / cover'
          }}
        >
          <div className="section-lg bg-gradient-primary text-white section-header">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-md-8 col-lg-7">
                  <div className="page-header-content text-center">
                    <h1>About Us</h1>
                    <nav
                      aria-label="breadcrumb"
                      className="d-flex justify-content-center"
                    >
                      <ol className="breadcrumb breadcrumb-transparent breadcrumb-text-light">
                        <li className="breadcrumb-item">
                          <Link to="/">Home</Link>
                        </li>
                        <li className="breadcrumb-item active" aria-current="page">
                          About Us
                        </li>
                      </ol>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*about section start*/}
        <section class="section section-lg  ">
          <div class="container">
            <div class="row justify-content-center">
              <div class="col-md-12">
                <div class="section-heading text-center mb-5">
                  <h2>About Us</h2>
                  <p>With the changes in time and the use of technology, Maatti Links Global Private Limited is known to be one of the best Indian manpower consultancy providing relevant jobs to skilled individuals. Matti Links Private Limited focuses on providing the best solution to people looking for jobs in different fields. </p>
                  <p>India is showing great promising growth in terms of job growth and employment. With Matti, we are linked with different organizations that are on a hiring spree and help candidates get the best job that brings a tremendous change in their career. </p>
                  <p>With the focus on driving the right talent to organizations to boost their growth and productivity, we have access to different businesses, allowing them to focus on their core operations and achieve their goals. </p>

                </div>
              </div>
            </div>

          </div>
        </section>
        {/*about section end*/}
      </>

    </div>

  )
}

export default About