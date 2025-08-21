import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./store/autha";
import { Helmet } from "react-helmet";
import Home from "./Components/home";
import About from "./Components/about";
import Contact from "./Components/contact";
import Service from "./Components/service";
import Login from "./Components/login";
import Signup from "./Components/signup";
import Fetchdata from "./Components/fetchdata";
import Registration from "./Components/formdata";
import Client from "./Components/client";
import UserProfile from "./Components/profile";
import reportWebVitals from "./reportWebVitals";
import DataTable from "./portal/pages/userdata";
import Registrationadmin from "./portal/pages/Registration";
import ClientRegistration from "./portal/pages/dashbord/clientRegistration";
import Approved from "./portal/pages/dashbord/approved";
import Deployeduser from "./portal/pages/dashbord/deployeduser";
import Pending from "./portal/pages/dashbord/pending";
import Rejected from "./portal/pages/dashbord/rejected";
import ErrorPage from "./Components/ErrorPage";
import Layout from "./Common_file/Layout";
import { CookiesProvider } from "react-cookie";
import Portallogin from "./portal/pages/portallogin";
import DashboardHeader from "./portal/pages/DashboardHeader";
import Layout2 from "./Common_file/layout2";
import Company_reg from "./Components/company_reg";
import Company_profile from "./portal/pages/dashbord/company_profile";
import Profileview from "./portal/pages/dashbord/profileview";

export default function Display() {
  return (
    <BrowserRouter>
      <Helmet>
        <title>MaattiLinks</title>
        <meta name="description" content="Get info for all your jobs" />
        <meta name="keywords" contents="Maattilinks , Jobs" />
      </Helmet>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/service" element={<Service />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/fetchdata" element={<Fetchdata />} />
          <Route path="/user-registration" element={<Registration />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/client" element={<Client />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/userdata" element={<DataTable />} />
          <Route path="admin/registration" element={<Registrationadmin />} />
          <Route path="/clientRegistration" element={<ClientRegistration />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
        <Route path="/layout2" element={<Layout2 />} />
        <Route path="/portallogin" element={<Portallogin />} />
        <Route path="/DashboardHeader" element={<DashboardHeader />} />
        <Route path="/rejected" element={<Rejected />} />
        <Route path="/deployeduser" element={<Deployeduser />} />
        <Route path="/approved" element={<Approved />} />
        <Route path="/pending" element={<Pending />} />
        <Route path="/company_reg" element={<Company_reg />} />
        <Route path="/company_profile" element={<Company_profile />} />
        <Route path="/profileview" element={<Profileview />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <CookiesProvider>
    <AuthProvider>
      <React.StrictMode>
        <Display />
      </React.StrictMode>
    </AuthProvider>
  </CookiesProvider>
);
reportWebVitals();
