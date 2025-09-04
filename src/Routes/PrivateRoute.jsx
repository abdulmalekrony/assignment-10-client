// import React, { use } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { Navigate } from 'react-router';

// const PrivateRoute = ({children}) => {

//     const {user} = use(AuthContext);
//     if(!user){
//         return <Navigate to="/login"></Navigate>

//     }
//     return children;
// };

// export default PrivateRoute;
import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const { user,loading } = useContext(AuthContext);
  const location = useLocation();

  if(loading){
    return <span className="loading loading-infinity loading-xs"></span>

  }

  if (!user) {
    return <Navigate state={location?.pathname} to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;



