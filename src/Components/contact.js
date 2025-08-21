import React, { useState } from 'react'
// import emailjs from '@emailjs/browser';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Swal from 'sweetalert2';
import axios from 'axios';
const Contact = () => {
  const [formData, setFormdata] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });
  const handleFormChange = (e) => {
    setFormdata({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const sendEmail = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://maattilinks.in/portal/api/send-email', formData);
      console.log(response);
      console.log(formData);
      const toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerPeogressBar: true,
        didOpen: (toast) => {
          toast.addEventListener("mouseenter", Swal.stopTimer);
          toast.addEventListener("mouseleave", Swal.resumeTimer);
        },
      });
      toast.fire({
        icon: "success",
        text: response.data.message,
        title: "Send Sucessfull"
      });
    }
    catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <Helmet>
        <title>Contact</title>
        <meta
          name="description"
          content="Get info for all your jobs" />
        <meta name="keywords" content="Maattilinks , Jobs, contact" />
      </Helmet>
      {/*promo section start*/}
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
                  <h1> Contact Us</h1>
                  <nav
                    aria-label="breadcrumb"
                    className="d-flex justify-content-center"
                  >
                    <ol className="breadcrumb breadcrumb-transparent breadcrumb-text-light">
                      <li className="breadcrumb-item">
                        <Link to="/">Home</Link>
                      </li>

                      <li className="breadcrumb-item active" aria-current="page">
                        Contact Us
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <!--page header section end--> */}
      <section className="section section-lg pb-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-6 mb-4 mb-md-4 mb-lg-0">
              <div className="rounded-custom text-center shadow-sm">
                <div className="card-body py-5">
                  <div className="icon icon-md text-secondary">
                    <i className="ti-mobile" />
                  </div>
                  <div>
                    <h5 className="h6">Call Us</h5>
                    <Link to="tel:+91 7321097777"> +91 7321097777</Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6 mb-4 mb-md-4 mb-lg-0">
              <div className="rounded-custom text-center shadow-sm">
                <div className="card-body py-5">
                  <div className="icon icon-md text-secondary">
                    <i className="ti-email" />
                  </div>
                  <div>
                    <h5 className="h6">Mail Us</h5>
                    <p className="text-muted mb-0"></p>
                    <Link to="mailto:maattilinksglobalpvtltd@gmail.com">Maattilinksglobal@gmail.com</Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6 mb-4 mb-md-4 mb-lg-0">
              <div className="rounded-custom text-center shadow-sm">
                <div className="card-body py-5">
                  <div className="icon icon-md text-secondary">
                    <i className="ti-headphone-alt" />
                  </div>
                  <div>
                    <h5 className="h6">Support</h5>
                    <p className="text-muted mb-0">We Support 24/7</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*promo section end*/}

      {/*contact us section start*/}
      <section className="section section-lg">
        <div className="container contact">
          <div className="col-12 pb-3 message-box d-none">
            <div className="alert alert-danger" />
          </div>
          <div className="row justify-content-around">
            <div className="col-md-6">
              <div className="contact-us-form bg-soft rounded p-5">
                <h4>Ready to get started?</h4>
                <form
                  action="#"
                  method="POST"
                  id="contactForm"
                  className="contact-us-form mt-4"
                  onSubmit={sendEmail}
                >
                  <div className="form-row">
                    <div className="col-12">
                      <div className="form-group">
                        <div className="input-icon">
                          <i className="ti-user" id='iqn' />
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          name="name"
                          value={formData.name}
                          onChange={handleFormChange}
                          placeholder="Enter name"
                          required="required"
                        />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <div className="input-icon">
                          <i className="ti-email" id='iqn' />
                        </div>
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          value={formData.email}
                          onChange={handleFormChange}
                          placeholder="Enter email"
                          required=''

                        />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <div className="input-icon">
                          <i className="ti-mobile" id='iqn' />
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleFormChange}
                          placeholder="Enter mobile no."
                          required=''

                        />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="input-icon">
                        <i className="ti-comment-alt" id='iqn' />
                      </div>

                      <div className="form-group">
                        <textarea
                          name="message"
                          id="message"
                          value={formData.message}
                          onChange={handleFormChange}
                          className="form-control"
                          rows={7}
                          cols={25}
                          placeholder="Message"
                          defaultValue={""}
                        />
                      </div>
                    </div>
                    <div className="col-sm-12 mt-3">
                      <button
                        type="submit"
                        className="btn btn-secondary"
                        id="btnContactUs"
                      >
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-md-5">
              <div className="contact-us-content">
                <h5>Office Address</h5>
                <address>
                  <li><b><i class="fa-solid fa-angles-right"></i> State: Bihar </b>
                    5th floor, Maya Plaza, Beside Jai Alankar Jewellers, RPS more,Bailey Road, Patna,Bihar-801503
                  </li>
                  <li><b><i class="fa-solid fa-angles-right"></i> State: Maharastra </b>
                    603A-Wing Arshie Complex ,  Panch Marg , Sunderwadi Versova , Andheri West Mumbai , Maharastra-400061</li>
                  <b className='pt-5'> Our Branches:</b>
                  <div className='branch '>
                    <ul className='pl-3'>
                      <li><i class="fa-solid fa-angles-right"></i> Delhi NCR</li> <li> <i class="fa-solid fa-angles-right"></i> Bengaluru</li> <li><i class="fa-solid fa-angles-right"></i> Dehradun</li>
                      <li><i class="fa-solid fa-angles-right"></i> Chandigarh</li> <li><i class="fa-solid fa-angles-right"></i> Hyderabad</li><li><i class="fa-solid fa-angles-right"></i> Jaipur</li><li><i class="fa-solid fa-angles-right"></i> Indore</li>
                    </ul>
                    <ul><li><i class="fa-solid fa-angles-right"></i>  Mumbai</li> <li><i class="fa-solid fa-angles-right"></i> Visakhpatnam</li><li><i class="fa-solid fa-angles-right"></i> Vadodara</li> <li><i class="fa-solid fa-angles-right"></i> Vijaywada</li> <li><i class="fa-solid fa-angles-right"></i> Kolkata</li>
                      <li><i class="fa-solid fa-angles-right"></i> Guwahati</li></ul>
                  </div>
                </address>
                <br />
                <span>Phone: +91 7321097777</span> <br />
                <span>
                  Email:{" "}
                  <Link to="mailto:Maattilinksglobal@gmail.com" className="link-color">
                    Maattilinksglobal@gmail.com
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*contact us section end*/}
      {/*contact map section start*/}
      <div className="section py-0">
        <div className="google-map mb-n2 opacity-9 w-100">

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57563.23909642061!2d85.04349307646326!3d25.614802075444846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed583b0a69560f%3A0xaf515989872f2518!2sJai%20Alankar%20Jewellers!5e0!3m2!1sen!2sin!4v1696489156133!5m2!1sen!2sin"
            height={450}
            style={{ border: 0 }}
            allowFullScreen=""
            title="gogle-map"
          />
        </div>
      </div>

      {/*contact map section end*/}
    </>
  )

}

export default Contact;