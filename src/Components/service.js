import React from 'react'
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
function Service() {
  return (
    <>
      <Helmet>
        <title>Services</title>
        <meta
          name="description"
          content="Get info for all your jobs" />
        <meta name="keywords" contents="Maattilinks , Jobs" />
      </Helmet>
      {/*page header section start*/}
      <section
        className=""
        style={{
          background:
            'url("assets/img/slider-img-4.jpg")no-repeat center center / cover'
        }}
      >
        <div className="section-lg bg-gradient-primary text-white section-header">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-md-8 col-lg-7">
                <div className="page-header-content text-center">
                  <h1>Our Services</h1>
                  <nav
                    aria-label="breadcrumb"
                    className="d-flex justify-content-center"
                  >
                    <ol className="breadcrumb breadcrumb-transparent breadcrumb-text-light">
                      <li className="breadcrumb-item">
                        <Link to="/">Home</Link>
                      </li>
                      {/* <li className="breadcrumb-item">
                      <a href="#">Pages</a>
                    </li> */}
                      <li className="breadcrumb-item active" aria-current="page">
                        Services
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*page header section end*/}

      {/*services section start*/}


      <section class="section section-lg">
        <div class="container">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="section-heading text-center mb-5">
                <h2>We Provide Quality Services</h2>

              </div>
            </div>
          </div>



          <div class="row">
            <div class="sercards cards col-12 col-sm-12 col-md-6 col-lg-6">

              <div class=" crads card bg-default text-white shadow-soft rounded mb-4">
                <div class="px-3 px-lg-4 py-5 text-center">
                  <span class="icon icon-lg d-block"><i class="fas fa-user-shield"></i></span>
                  <h5>Recruitment Process</h5>
                  <p class="mb-0">Some of the recruitment processes can be time-consuming and need many resources. Our team helps to understand your requirement process, hence freeing up your time to focus on core business activities. We focus on everything from job postings to candidate sourcing to screening, interviewing, and onboarding. </p>
                </div>

              </div>
            </div>
            <div className=' sercards col-12 col-sm-12 col-md-6 col-lg-6 '>  
            <div class="card bg-success text-white shadow-soft rounded mb-4">
              <div class="px-3 px-lg-4 py-5 text-center">
                <span class="icon icon-lg d-block"><i class="fas fa-fire"></i></span>
                <h5>Executive Research</h5>
                <p class="mb-0"> For certain leadership and top-level positions, it requires extensive research. Our team focuses on providing a systematic approach to attract high-caliber professionals who have good skills, experience, and leadership qualities to drive your organization’s success. </p>
              </div>
            </div>
            </div>


            <div class="sercards col-12 col-sm-12 col-md-6 col-lg-6">
              <div class="card bg-secondary text-white shadow-soft rounded mb-4">
                <div class="px-3 px-lg-4 py-5 text-center">
                  <span class="icon icon-lg d-block"><i class="fas fa-lightbulb"></i></span>
                  <h5>Compliance Management</h5>
                  <p class="mb-0">Compliance Management plays a major role of importance in any organization. It is important to stay compliant with labor laws, regulations, and other statutory requirements. We focus on the organization and adhere to all rules and regulations from documentation to audits we handle all the queries.</p>
                </div>
              </div>
            </div>

            <div className='sercards col-12 col-sm-12 col-md-6 col-lg-6'>
              <div class="card bg-primary text-white shadow-soft rounded mb-4">
                <div class="px-3 px-lg-4 py-5 text-center">
                  <span class="icon icon-lg d-block"><i class="fas fa-shapes"></i></span>
                  <h5>Training & Development</h5>
                  <p class="mb-0">We focus on the growth and development of the employees and use certain strategies to enhance their knowledge, skills, and performance. Our training includes different leadership programs, soft skills, technical skills, and industry-specified training. </p>
                </div>
              </div>
            </div>
            <div className=''>
              <div class="sercards card  bg-warning  text-white shadow-soft rounded mb-4">
                <div class="px-3 px-lg-4 py-5 text-center">
                  <span class="icon icon-lg d-block"><i class="fa-solid fa-layer-group"></i></span>
                  <h5>Permanent Staffing</h5>
                  <p class="mb-0">It is important to find good people for your organization with the necessary skills that adhere to the company. With our permanent staffing service, we focus on finding the best talent for your organization by process of candidate screening, assessments, and different kinds of interviews. </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>
      {/*services section end*/}
    </>
  )

}

export default Service;