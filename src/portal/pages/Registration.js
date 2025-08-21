import React from 'react'
import './admin.css'
import { useState } from 'react'
import axios from 'axios'
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom"


const Registrationadmin = () => {
  // registration
  const [fullname, setfullname] = useState()
  const [number, setnumber] = useState()
  const [email, setemail] = useState()
  const [pass, setpass] = useState()
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8000/register", { fullname, number, email, pass })

      // alert("Admin Registerd Successfully");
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
        title: "Admin Registration successfully",
    });
      navigate('/login');
    }
    catch (err) {
    console.log("Internal Server Error 5001");
    Swal.fire({
      icon: "error",
      title: "try Again....",
      text: 'Something Wrong',
  });
    }
  }



  return (
    <div id="container">
      {/*  registration - form  starts */}

      <div className="registration form">
        <header>Admin Reg.</header>


        <form onSubmit={handlesubmit}>
          <input type="text" name='fullName' placeholder="Enter your Fullname" onChange={(e) => setfullname(e.target.value)} />
          <input type="number" name='number' placeholder="Enter your Mobile Number" onChange={(e) => setnumber(e.target.value)} />
          <input type="email" name='email' placeholder="Enter your email" onChange={(e) => setemail(e.target.value)} />
          <div className="password">
            <input type="password" name='pass' placeholder="Create a password" onChange={(e) => setpass(e.target.value)} /> <img src="" alt="" />
          </div>
          <input type="submit" className="button" defaultValue="Signup" />
        </form>
        <div className="signup">
          <span className="signup">Already have an account?
            <Link to="/login">Admin Login</Link>
          </span>
        </div>
      </div>
    </div>
  )
}
export default Registrationadmin;

