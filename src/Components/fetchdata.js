import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
const API = "https://jsonplaceholder.typicode.com/users";
const Fetchdata = () => {
  const [user, setUser] = useState([]);

  const fetchUser = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      if (data.length > 0) {
        setUser(data);
      }
      console.log(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchUser(API);
  }, []);

  return (
    <>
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
              <h1> Appproved Data  </h1>
              <nav
                aria-label="breadcrumb"
                className="d-flex justify-content-center"
              >
                <ol className="breadcrumb breadcrumb-transparent breadcrumb-text-light">
                  <li className="breadcrumb-item">
                    <Link to="/">Home</Link>
                  </li>
    
                  <li className="breadcrumb-item active" aria-current="page">
                  Appproved Data 
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>
    <div clasasName="table mt-0" >
      <div className="heading"> 
        <hr/>
      <h1>Appproved Data Tabel</h1>
      <hr/>
      </div>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Address</th>
        </tr>
      </thead>
      <tbody>
        {/* <UserData users={user} /> */}
        {user && user.map((key,index)=>(
          <tr>
          <td>{key.id}</td>
          <td>{key.name}</td>
          <td>{key.email}</td>
      </tr>
        ))}
      </tbody>
    </table>
    </div>
    </>
  );
};

export default Fetchdata;