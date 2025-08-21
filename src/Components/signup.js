import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
function Signup() {
  return (
    <>
      <Helmet>
        <title>Signup</title>
        <meta name="description" content="Get info for all your jobs" />
        <meta name="keywords" contents="Maattilinks , Jobs" />
      </Helmet>

      {/*sign up section start*/}
      <section
        className="section section-lg section-header position-relative min-vh-100 flex-column d-flex justify-content-center"
        style={{
          background:
            'url("assets/img/slider-bg-1.svg")no-repeat center bottom / cover',
        }}
      >
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-md-7 col-lg-6">
              <div className="hero-content-left text-white">
                <h1 className="display-2">Create Your Account</h1>
                <p className="lead">
                  Keep your face always toward the sunshine - and shadows will
                  fall behind you.
                </p>
              </div>
            </div>
            <div className="col-md-5 col-lg-5">
              <div className="card login-signup-card shadow-lg mb-0">
                <div className="card-body px-md-5 py-5">
                  <div className="mb-5">
                    <h3>Create Account</h3>
                    <p className="text-muted">
                      Sign in to your account to continue.
                    </p>
                  </div>
                  {/*sign up form*/}
                  <form className="login-signup-form" action="#">
                    <div className="form-group">
                      {/* Label */}
                      <label className="font-weight-bold">Your Name</label>
                      {/* Input group */}
                      <div className="input-group input-group-merge">
                        <div className="input-icon">
                          <i className="ti-user" />
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter your name"
                          required=""
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      {/* Label */}
                      <label className="font-weight-bold">Email Address</label>
                      {/* Input group */}
                      <div className="input-group input-group-merge">
                        <div className="input-icon">
                          <i className="ti-email" />
                        </div>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="name@address.com"
                          required=""
                        />
                      </div>
                    </div>
                    {/* Password */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="font-weight-bold">Password</label>
                      {/* Input group */}
                      <div className="input-group input-group-merge">
                        <div className="input-icon">
                          <i className="ti-lock" />
                        </div>
                        <input
                          type="password"
                          className="form-control"
                          placeholder="Enter your password"
                        />
                      </div>
                    </div>
                    <div className="my-4">
                      <div className="form-check square-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          defaultValue=""
                          id="check-terms"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="check-terms"
                        >
                          I agree to the{" "}
                          <Link to="#">terms and conditions</Link>
                        </label>
                      </div>
                    </div>
                    {/* Submit */}
                    <button className="btn btn-block btn-secondary border-radius mt-4 mb-3">
                      Sign up
                    </button>
                  </form>
                </div>
                <div className="card-footer bg-soft text-center border-top px-md-5">
                  <small>Already registered?</small>
                  <Link to="login.html" className="small">
                    {" "}
                    Login
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*sign up section end*/}
    </>
  );
}

export default Signup;
