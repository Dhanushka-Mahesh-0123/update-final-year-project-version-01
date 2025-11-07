import React from "react";
import { Navigate } from "react-router";
import { useAuth } from "./useAuth";


export default function ProtectedRoute({ children, allowedRoles, redirectTo }) {
  const { user } = useAuth();
  if (!user) return <Navigate to={redirectTo} replace/>; // Not logged in
  
  // Handle array of roles or single role
  if (allowedRoles !== undefined) {
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    if (!roles.includes(user.role)) {
      return <Navigate to="/unauthorized" replace />; // Wrong role
    }
  }
  
  return children;
}


// PublicRoute.jsx - For routes that should only be accessible when NOT authenticated
export const PublicRoute = ({ children, redirectTo }) => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};
