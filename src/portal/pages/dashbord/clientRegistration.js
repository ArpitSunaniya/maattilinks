import axios from 'axios';
import React, { useState } from 'react';
import Swal from "sweetalert2";
import { useNavigate } from 'react-router-dom';

const ClientRegistration = () => {
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState('');
  const formData = { company, address, country, state, city, name, number, email };

  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/clients', formData);
      // alert("Client Registerd SuccessFully");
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
        title: "Client Registration successfully",
      });
      navigate("/")
    } catch (error) {
      console.error("Axios error sending the data:", error);
      Swal.fire({
        icon: "error",
        title: "try Again....",
        text: 'Something Wrong',
      });
    }
  }

  return (
    <div className="container">
      <div className="container">
        <form className="form" onSubmit={handlesubmit}>
          <h2> Clients Registration Form </h2>

          <div className="form-group">
            <label htmlFor="Company-name">Company Name:</label>
            <div className="relative">
              <input className="form-control" name="company" onChange={(e) => setCompany(e.target.value)} type="text" required placeholder="Type your company name here..." />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="text">Company address:</label>
            <div className="relative">
              <input className="form-control" type="text" name='address' onChange={(e => setAddress(e.target.value))} required placeholder="Type your company address" />
            </div>
          </div>
          <div className="form-group">
            <label >Country:</label>
            <div className="relative">
              <input className="form-control" name="country" onChange={e => setCountry(e.target.value)} type="text" required placeholder="Mention your country..." />
            </div>
          </div>
          <div className="form-group">
            <label > State</label>
            <div className="relative">
              <input className="form-control" name='state' type="text" onChange={e => setState(e.target.value)} required placeholder="Mention your state..." />
            </div>
          </div>
          <div className="form-group">
            <label >City:</label>
            <div className="relative">
              <input className="form-control" name='city' onChange={e => setCity(e.target.value)} type="text" required placeholder="Mention your city..." />
            </div>
          </div>

          <div className="form-group">
            <label > Person Name:</label>
            <div className="relative">
              <input className="form-control" name='name' onChange={(e) => setName(e.target.value)} type="text" required placeholder="Type your name..." />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="name">Contact No:</label>
            <div className="relative">
              <input className="form-control" name='number' onChange={(e) => setNumber(e.target.value)} type="number" id required placeholder="Type your contact no..." />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="name">Email:</label>
            <div className="relative">
              <input className="form-control" name='email' onChange={(e) => setEmail(e.target.value)} type="email" id="email" required placeholder="Type your email..." />
            </div>
          </div>
          <button className="btn btn-success" type="Submit">Register as a Client <i className="fa fa-fw fa-paper-plane" /></button>
        </form>
      </div>

    </div>
  );
}

export default ClientRegistration;
