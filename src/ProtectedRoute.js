import React from 'react';
import { Route, Navigate } from 'react-router-dom';

const ProtectedRoute = ({ element, authenticated, redirectPath }) => {
  return authenticated ? (
    <Route element={element} />
  ) : (
    <Navigate to={redirectPath} state={{ from: window.location.pathname }} />
  );
};

export default ProtectedRoute;
