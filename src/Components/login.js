import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import axios from "axios";
import Swal from "sweetalert2";
import { useAuth } from "../store/autha";
import { useCookies } from "react-cookie";

function Login() {
  const [Cookies, setCookies] = useCookies(['username']);
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const Useremail = formData.email;
  const handleSubmit = async (e) => {

    e.preventDefault();
    setCookies('username', Useremail);
    try {
      const response = await axios.post(
        "https://maattilinks.in/portal/api/applicant-login",
        formData
      );
      const data = response.data;
     if(data.error===true){
      const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.addEventListener("mouseenter", Swal.stopTimer);
          toast.addEventListener("mouseleave", Swal.resumeTimer);
        },
      });
      Toast.fire({
        icon: "success",
        title: "Logged in successfully",
      });
      console.warn("login data", data);
      console.log(Cookies.username)
      login(data);
      navigate("/profile");
     }else{
        Swal.fire({
          icon: "error",
          title: "try Again....",
          text: 'Email Id is Incorrect',
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title:"try Again....",
        text: 'server error this not responding',
      });
      console.log("error", error);
    }
  };

  return (
    <>
      <Helmet>
        <title>Login</title>
        <meta name="description" content="Get info for all your jobs" />
        <meta name="keywords" contents="Maattilinks , Jobs" />
      </Helmet>
      {/*login section start*/}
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
                <h1 className="display-2">Welcome Back !</h1>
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
                    <h3>Login</h3>
                    <p className="text-muted">
                      Sign in to your account to continue.
                    </p>
                  </div>
                  {/*login form*/}
                  <form className="login-signup-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label className="font-weight-bold">Email Address</label>
                      <div className="input-group input-group-merge">
                        <div className="input-icon">
                          <i className="ti-email" />
                        </div>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="name@gmail.com"
                          onChange={handleChange}

                          name="email"
                          required
                        />
                      </div>
                    </div>
                    {/* Password */}
                    <div className="form-group">
                      <div className="row">
                        <div className="col">
                          <label className="font-weight-bold">Password</label>
                        </div>
                        {/* <div className="col-auto">
                          <Link
                            to="password-reset.html"
                            className="form-text small text-muted"
                          >
                            Forgot password?
                          </Link>
                        </div> */}
                      </div>
                      <div className="input-group input-group-merge">
                        <div className="input-icon">
                          <i className="ti-lock" />
                        </div>
                        <input
                          type="password"
                          name="password"
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Enter your password"
                        />
                      </div>
                    </div>
                    {/* Submit */}
                    <button
                      type="submit"
                      className="btn btn-block btn-secondary mt-4 mb-3"
                    >
                      Sign in
                    </button>
                  </form>
                </div>
                <div className="card-footer bg-soft text-center border-top px-md-5">
                  <small>Not registered?</small>
                  <Link to="/user-registration" className="small">
                    {" "}
                    Create account
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*login section end*/}
    </>
  );
}

export default Login;
