import React from "react";
import { Navigate } from "react-router-dom";
import { getToken } from "../lib/auth.js";

/**
 * Wrap any admin route with this component.
 * If no JWT token is stored → redirect to login page.
 */
export default function ProtectedRoute({ children }) {
  const token = getToken();
  if (!token) {
    return <Navigate to="/ca-firm/admin/login" replace />;
  }
  return children;
}
