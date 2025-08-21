import React from "react";
import { AiTwotoneHome } from "react-icons/ai";
import { BsPersonUp } from "react-icons/bs";
import { BsPersonCircle } from "react-icons/bs";
import { Link } from "react-router-dom";

const Sidebar = ({ isOpen }) => {
    return (
        <nav className={`sidebar ${isOpen ? "open" : ""}`}>
            <div className="flex justify-center mt-4 -ml-10 mb-14">
           
            </div>
            <ul className="sidebarmenu">
            <li>
                 <div className="home">
              <AiTwotoneHome />
                <span><Link to='/admin'>Home</Link></span>
                </div>
                </li>
                <li>
                <div className="Profile">
              <BsPersonCircle />
               <span> <Link to='/login'>Profile</Link></span>
               </div> </li>
              
                <li> 
                <div className="Emp"><BsPersonUp />
                <span><Link to='/client'>clients</Link> </span>
                </div> 
                
                </li>
                <li> 
                <div className="Emp"><BsPersonUp />
                <span><b><Link to='/deployeduser'>deployed</Link> </b></span>
                </div> 
                
                </li>
                <li> 
                <div className="Emp"><BsPersonUp />
                <span><Link to='/deployed-applicant'>deployed</Link> </span>
                </div> 
                
                </li>
                
               </ul>
        </nav>
    );
};

export default Sidebar;