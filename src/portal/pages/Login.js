import React from 'react'
import './admin.css'
import { useState } from 'react'
import axios from 'axios'
import { Link , useNavigate } from "react-router-dom"


const Login = () => {
  // login 
  const [email, setemail] = useState();
  const [password, setpassword] = useState();
  const navigate = useNavigate();
  axios.defaults.withCredentials = true  ;
  const loginsubmit = (e) => {
    e.preventDefault();

    try {
      axios.post("http://localhost:8000/login", { email, password })
        .then(res => {
          if (res.data.Status === "Success") {
            // alert("login Successfull");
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
              icon: "Success",
              title: "Login successfully",
          });
            navigate('/dashbord');
         } else {
            // alert(res.data.Error);
            Swal.fire({
              icon: "error",
              title: "try Again....",
              text: 'Something Wrong',
          });
          }
        })
    }
    catch (err) { console.log(err) };

  }


  return (
    <>
      <div id="container">
        <div className="login form">
          <header>Admin Login</header>

          <form onSubmit={loginsubmit}>
            <input type="email" name='userName' placeholder="Enter your email" onChange={(e) => setemail(e.target.value)} />
            <input type="password" placeholder="Enter your password" onChange={(e) => setpassword(e.target.value)} />
            {/* <a href="/forget">Forgot password?</a> */}
            <input type="submit" className="button" defaultValue="Login" />
          </form>
 

          <div className="signup">
            <span className="signup">Don't have an account?
              <Link to="/registration">Registration</Link>
            </span>
          </div>
        </div>
      </div>
    </>
  )

}

export default Login; 