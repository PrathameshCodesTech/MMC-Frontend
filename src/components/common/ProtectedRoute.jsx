import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated } from '../../utils/helpers';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const authenticated = isAuthenticated();

  if (!authenticated) {
    console.log('🚫 Redirecting unauthenticated user to login');
    // Redirect to login and save the attempted location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // User is authenticated, render the protected component
  return children;
};

export default ProtectedRoute;