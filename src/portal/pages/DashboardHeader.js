import React, { useState, useEffect } from 'react'
import { NavLink} from 'react-router-dom';
import Pheader from './dashbord/pheader';
import Pfooter from './dashbord/pfooter';
import { useAuth } from '../../store/autha';
import CountUp from 'react-countup';
import Collapsible from 'react-collapsible';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function DashboardHeader() {
  const { portallogout } = useAuth;
  const { adminlogin } = useAuth();
  
  const [record, setRecords] = useState({
    totalApplications: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
    deploy: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    try {
      axios.get('https://maattilinks.in/portal/api/total-applications')
        .then((response) => {
          const data = response.data;
          setRecords(data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    } catch (error) {
      console.error("Error:", error);
    }
  }, []);

  const [isopen, setIsopen] = useState(false)
  const toggleCollapsible = () => {
    setIsopen(!isopen);
  }
  const [isopens, setIsopens] = useState(false)
  const toogleclients = () => {
    setIsopens(!isopens);
  }
  if (!adminlogin) {
    navigate('/');
}
  return (

    <>
      <Pheader />
      <div className="d-flex" id="wrapper">
        {/* Sidebar */}
        <div className="sb" id="sidebar-wrapper">
          <div className="list-group list-group-flush my-3">
            <NavLink
              to="/DashboardHeader"
              className="list-group-item list-group-item-action bg-transparent second-text fw-bold"
            >
              <i className="fas fa-gift fs-1 l-2" />
              Dashboard
            </NavLink>
            <NavLink
              to='#'
              onClick={toggleCollapsible}
              className="list-group-item list-group-item-action bg-transparent second-text fw-bold  onfocus:red">
              <i className=" fa-solid fa-globe me-2" />
              Applications
            </NavLink>

            <Collapsible trigger="" open={isopen} onTriggerOpening={() => setIsopen(true)} onTriggerClosing={() => setIsopen(false)}>
              <NavLink
                to="/approved"
                className="list-group-item  list-group-item-action bg-transparent second-text fw-bold"
                activeClassName="activelink"

              >
                <i className=" fa-solid fa-person-circle-check me-2" />
                Approved
              </NavLink>
              <NavLink
                to="/pending"
                className="list-group-item list-group-item-action bg-transparent second-text fw-bold"
                activeClassName="activelink"

              >
                <i className="fas fa-paperclip me-2" />
                Pending
              </NavLink>
              <NavLink
                to="/rejected"
                className="list-group-item list-group-item-action bg-transparent second-text fw-bold"
                activeClassName="activelink"
              >
                <i className="fa-solid fa-user-xmark me-2" />
                Rejected
              </NavLink>
            </Collapsible>
            <NavLink
              to="/deployeduser"
              className="list-group-item list-group-item-action bg-transparent second-text fw-bold"
              activeClassName="activelink"
            >
              <i className=" fas fa-hand-holding-usd fs-1" />
              <b>Deploy</b>
            </NavLink>
            <NavLink to='/DashboardHeader' onClick={toogleclients}
              className="list-group-item list-group-item-action bg-transparent second-text fw-bold "
            >
              <i class="fa-solid fa-address-book"></i>
              Clients
            </NavLink>
            <Collapsible trigger="" open={isopens} onTriggerOpening={() => setIsopens(true)} onTriggerClosing={() => setIsopens(false)}>
              <NavLink
                to='/company_reg'
                className="list-group-item list-group-item-action bg-transparent second-text fw-bold">
                <i className=" fa-solid fa-plus fs-1" />
                Add Clients
              </NavLink>
              <NavLink
                to='/company_profile'
                className="list-group-item list-group-item-action bg-transparent second-text fw-bold">
                <i class="fa-solid fa-address-card"></i>
                View All
              </NavLink>
            </Collapsible>
            <NavLink
              to="/portallogin"
              onClick={portallogout}
              className="list-group-item list-group-item-action bg-transparent text-danger fw-bold"
            >
              <i className="fas fa-power-off me-2" />
              Logout
            </NavLink>
          </div>
        </div>
        {/* /#sidebar-wrapper */}
        {/* Page Content */}
        <div id="page-content-wrapper">
          <div className="container-fluid px-4">
            <div className="row g-3 my-2">
              <div className="col-md-3">
              <NavLink
              to="/profileview"
              >
                <div className="p-3 bg-white shadow-sm d-flex justify-content-around align-items-center rounded">
                  <i className="fa-solid fa-users fs-1 primary-text border rounded-full secondary-bg p-3" />
                  <div>
                    <h3 className="fs-2" id="application"><CountUp end={record.total ? record.total : '0'} /> </h3>
                    <p className="fs-5"> Total Applications</p>
                  </div>
                </div>
              </NavLink>
              </div>
              <div className="col-md-3">
                <NavLink
                  to="/approved"
                >
                  <div className="p-3 bg-white shadow-sm d-flex justify-content-around align-items-center rounded">
                    <i className=" fa-solid fa-person-circle-check fs-1 primary-text border rounded-full secondary-bg p-3" />
                    <div>
                      <h3 className="fs-2" > <CountUp end={record ? record.approved : '0'} /> </h3>
                      <p className="fs-5">Approved</p>
                    </div>
                  </div>
                </NavLink>
              </div>
              <div className="col-md-3">
                <NavLink to="/pending">
                  <div className="p-3 bg-white shadow-sm d-flex justify-content-around align-items-center rounded">
                    <i className="fas fa-paperclip fs-1 primary-text border rounded-full secondary-bg p-3" />
                    <div>
                      <h3 className="fs-2" id='pending'><CountUp end={record ? record.pending : '0'} /> </h3>
                      <p className="fs-5">Pending</p>
                    </div>
                  </div>
                </NavLink>
              </div>
              <div className="col-md-3">
                <NavLink to="/rejected">
                  <div className="p-3 bg-white shadow-sm d-flex justify-content-around align-items-center rounded">
                    <i className="fa-solid fa-user-xmark fs-1 primary-text border rounded-full secondary-bg p-3" />
                    <div>
                      <h3 className="fs-2" id="rejected"><CountUp end={record ? record.rejected : '0'} /> </h3>
                      <p className="fs-5">Rejected</p>
                    </div>
                  </div>
                </NavLink>
              </div>
              <div className="col-md-3">
                <NavLink to="/Deployeduser">
                  <div className="p-3 mt-5 bg-white shadow-sm d-flex justify-content-around align-items-center rounded">
                    <i className="fas fa-hand-holding-usd fs-1 primary-text border rounded-full secondary-bg p-3" />
                    <div>
                      <h3 className="fs-2" id="deploy"><CountUp end={record ? record.deploy : '0'} /> </h3>
                      <p className="fs-5">Deploy</p>
                    </div>
                  </div>
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /#page-content-wrapper */}
      <Pfooter />
    </>
  )
};

export default DashboardHeader;