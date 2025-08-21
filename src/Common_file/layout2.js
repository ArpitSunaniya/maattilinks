import React from 'react'
import Pheader from '../portal/pages/dashbord/pheader'
import Pfooter from '../portal/pages/dashbord/pfooter';
import { Outlet } from 'react-router-dom';
import PSidebar from './PSidebar';

const Layout2 =()=>{
  return(
        <>
        <Pheader/>
        <PSidebar />
        <Outlet/>
        <Pfooter/>
        </>
  )
};
export default Layout2;