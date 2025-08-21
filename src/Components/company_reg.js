import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import axios from 'axios';
import Pheader from '../portal/pages/dashbord/pheader';
import Pfooter from '../portal/pages/dashbord/pfooter';
import { useAuth } from '../store/autha';
import PSidebar from '../Common_file/PSidebar';

function Company_reg() {
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');

  const { adminlogin } = useAuth();
  const navigate = useNavigate();

  const formdata = { company, address, country, state, city, name, email, number };
  console.log(formdata);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://maattilinks.in/portal/api/create-client', formdata);
      console.log("data", formdata)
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
        title: "Registration successfully",
      });


    }
    catch (error) {
      console.error('error fetching data:', error);
      Swal.fire({
        icon: "error",
        title: "try Again....",
        text: 'Something Wrong',
      });
    }
  }
  if (!adminlogin) {
    navigate('/');
  }


  return (
    <>
    
        <div className='creg'>
          <Pheader />

          {/* Sign up section start */}


          <div id="page-content-wrapper">
            <div className=" container-fluid px-0">
              <PSidebar />
              <div className="col-md-10 col-lg-10">
                <div className="card login-signup-card shadow-lg mb-0">
                  <div className="card-body px-md-5 py-5">
                    <div className="mb-5">
                      <h1>Add New Clients</h1>
                      <p className="text-muted">Register to your Company to continue.</p>
                    </div>
                    <form onSubmit={handleSubmit}>
                      <div className="form-group">
                        <label className="font-weight-bold">Company Name:</label>
                        <div className="input-group input-group-merge">
                          <div className="input-icon">
                            {/* <i className="ti-user" /> */}
                          </div>
                          <input
                            className="form-control"
                            name="company"
                            onChange={(e => setCompany(e.target.value))}
                            type="text"
                            value={company}
                            required
                            placeholder="Type your company name here..."
                          />
                        </div>
                      </div>
                      
                      <div className="form-group">
                        {/* Label */}
                        <label className="font-weight-bold">Address:</label>
                        {/* Input group */}
                        <div className="input-group input-group-merge">
                          <div className="input-icon">
                            {/* <i className="ti-user" /> */}
                          </div>
                          <input
                            className="form-control"
                            type="text"
                            name='address'
                            onChange={(e) => setAddress(e.target.value)}
                            value={address}
                            required
                            placeholder="Company address"
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="font-weight-bold">City:</label>
                        <div className="input-group input-group-merge">
                          <div className="input-icon">
                            {/* <i className="ti-user" /> */}
                          </div>
                          <input
                            className="form-control"
                            name="City"
                            onChange={(e) => setCity(e.target.value)}
                            type="text"
                            value={city}
                            required
                            placeholder="Enter city "
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="font-weight-bold">State:</label>
                        <div className="input-group input-group-merge">
                          <div className="input-icon">
                            {/* <i className="ti-user" /> */}
                          </div>
                          <input
                            className="form-control"
                            name="state"
                            onChange={(e) => setState(e.target.value)}
                            type="text"
                            value={state}
                            required
                            placeholder="state"
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="font-weight-bold">Country:</label>
                        <div className="input-group input-group-merge">
                          <div className="input-icon">
                          </div>
                          <input
                            className="form-control"
                            name="country"
                            onChange={(e) => setCountry(e.target.value)}
                            type="text"
                            value={country}
                            required
                            placeholder="Country"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="font-weight-bold">Owner Name:</label>
                        <div className="input-group input-group-merge">
                          <div className="input-icon">
                            {/* <i className="ti-user" /> */}
                          </div>
                          <input
                            className="form-control"
                            name="name"
                            onChange={(e) => setName(e.target.value)}
                            type="text"
                            value={name}
                            required
                            placeholder="Owner Name"
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="font-weight-bold">Contact No:</label>
                        <div className="input-group input-group-merge">
                          <div className="input-icon">
                            {/* <i className="ti-user" /> */}
                          </div>
                          <input
                            className="form-control"
                            name="number"
                            onChange={(e) => setNumber(e.target.value)}
                            type="mobileno"

                            required
                            placeholder="Contact info..."
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="font-weight-bold">Email Address:</label>
                        <div className="input-group input-group-merge">
                          <div className="input-icon">
                            {/* <i className="ti-email" /> */}
                          </div>
                          <input
                            className="form-control"
                            name="email"
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            value={email}
                            required
                            placeholder="Enter Email id"
                          />
                        </div>
                      </div>
                      <button className="btn btn-block btn-secondary border-radius mt-4 mb-3">
                        Register
                      </button>
                    </form>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>

          {/* </section> */}

      <Pfooter />

    </>
  );
};
export default Company_reg;
