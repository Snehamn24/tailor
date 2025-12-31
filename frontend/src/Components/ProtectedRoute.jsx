// Components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem("token"); // check if logged in

  if (!token) {
    return <Navigate to="/Login" replace />; // redirect if not logged in
  }

  return children; // allow access if logged in
}
