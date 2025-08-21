import React from 'react'
import { Link } from 'react-router-dom';
import { useAuth } from '../store/autha';
const Header = () => {
  const { user, logout } = useAuth();
 
  return (
    <>
      {/* --------header-section start------------ */}
      {/* <div id="preloader">
        <div className="loader1">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      preloader end  */}
      {/*header section start*/}
      <header className="header position-relative z-9">
        <nav className="navbar navbar-expand-lg navbar-transparent navbar-dark navbar-theme-primary fixed-top headroom color-black">
          <div className="container position-relative">
            <Link className="navbar-brand mr-lg-3" to="/">
              <img
                className="navbar-brand-dark"
                src="/assets/img/Maattilinks.png"
                alt="MaatiLinks"
              />
            
            </Link>
            <div className="navbar-collapse collapse" id="navbar-default-primary">
              <div className="navbar-collapse-header">
                <div className="row">
                  <div className="col-6 collapse-brand">
                    <Link to="#">
                      <img
                        src="/assets/img/Maattilinks.png"
                        alt="MaatiLinks"
                      />
                    </Link>
                  </div>
                  <div className="col-6 collapse-close">
                    <i
                      className="fas fa-times"
                      data-toggle="collapse"
                      role="button"
                      data-target="#navbar-default-primary"
                      aria-controls="navbar-default-primary"
                      aria-expanded="false"
                      aria-label="Toggle navigation"
                    />
                  </div>
                </div>
              </div>
              <ul className="navbar-nav navbar-nav-hover ml-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to='/about'>
                    About Us
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">
                    Contact Us
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/service">
                    Services
                  </Link>
                </li>
                {user ? (
                  <>
                    <li>
                      <Link className="nav-link" to="/profile">
                        Profile
                      </Link>
                    </li>
                    <li>
                      <button className="btn btn-link nav-link" onClick={logout}>
                        Sign Out
                      </button>
                    </li>
                  </>
                ) : (

                  <>
                    <li>
                      <Link className="nav-link" to="/user-registration">
                        Signup
                      </Link>
                    </li>
                    <li>
                      <Link className="nav-link" to="/login">
                        Login
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
            <div className="d-flex align-items-center">
              <button
                className="navbar-toggler ml-2"
                type="button"
                data-toggle="collapse"
                data-target="#navbar-default-primary"
                aria-controls="navbar-default-primary"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon" />
              </button>
            </div>
          </div>
        </nav>
      </header>

    </>
  )
};

export default Header;