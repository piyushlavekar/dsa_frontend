// import React from 'react';
// import { useSelector } from 'react-redux';
// import { Navigate } from 'react-router-dom';

// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, status } = useSelector(state => state.auth);

//   // If auth status is still being determined, you can show a loader
//   if (status === 'loading') {
//       return <div>Loading Auth...</div>;
//   }
  
//   if (!isAuthenticated) {
//     // Redirect them to the /login page, but save the current location they were
//     // trying to go to. This is a good user experience.
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;

// src/components/ProtectedRoute.jsx

import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // --- CHANGE: We ONLY care about isAuthenticated here ---
  const { isAuthenticated, token } = useSelector(state => state.auth);

  // If there is no token and the user is not authenticated, redirect to login.
  // We check the token as well because the initial state from localStorage might be true
  // for a moment even if the token is expired.
  if (!isAuthenticated && !token) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, render the child component (the actual page).
  return children;
};

export default ProtectedRoute;