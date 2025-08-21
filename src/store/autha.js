import { createContext, useContext, useState } from "react";

import { useCookies } from "react-cookie";

const AuthContext = createContext();
export const useAuth = () => {
  return useContext(AuthContext);
}; 

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [adminlogin, setAdmin] = useState(null);
  const [cookies, removeCookie] = useCookies(["username"]);

  const login = (userData) => {
    setUser(userData);
  };
  const portallogin = (admindata) => {
    setAdmin(admindata);
    
  }
  const portallogout = () => {
    setAdmin(null);
    console.log("adminlogout ",adminlogin)
  }
  const logout = async () => {

    removeCookie(['username']);
    setUser(null);
    console.log(["username"])

  };
  //console.log("adminn login successful",adminlogin)
  return (
    <AuthContext.Provider value={{ user, login, logout ,portallogin, portallogout ,adminlogin}}>
      {children}
    </AuthContext.Provider>
  );
};
