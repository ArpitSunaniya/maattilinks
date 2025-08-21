import React, { useState } from "react";
import Sidebar from "./SideBar"
import MainContent from "./maincontent"
import Topbar from "./TopBar";
// import './layout.css'



const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`app ${isSidebarOpen ? "open" : ""}`}>
      <Sidebar isOpen={isSidebarOpen} />
      <Topbar  toggleSidebar={toggleSidebar} />
      <MainContent />
    </div>
  );
};

export default Layout;