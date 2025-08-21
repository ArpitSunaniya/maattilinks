  
import React, { useState, useEffect } from 'react'
import {NavLink, Link} from 'react-router-dom';
import Collapsible from 'react-collapsible';
import { useAuth } from '../store/autha';
const PSidebar = () => {
    const { portallogout} = useAuth;
    const [isopen, setIsopen] = useState(false)
    const toggleCollapsible = () => {
      setIsopen(!isopen);
    }
    const [isopens, setIsopens] = useState(false)
    const toogleclients = () => {
      setIsopens(!isopens);
    }
  return (
   <>
        {/* Sidebar */}
        <div className="sb" id="sidebar-wrapper">
          <div className="list-group list-group-flush my-3">
            <NavLink
              to="/DashboardHeader"
              className="list-group-item list-group-item-action bg-transparent second-text fw-bold"
            >
              <i className="fas fa-gift fs-1 l-2" />
              <b>Dashboard</b>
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
              <b>Clients</b>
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
        </>
  )
}

export default PSidebar