import React, { useContext, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { StoreContext } from "./StoreContext";


const AdminRoute = ({ children }) => {
  const { loggedInUser } = useContext(StoreContext);


  if (!loggedInUser || loggedInUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
