import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../../utils/helpers';
import { DEFAULT_REDIRECT } from '../../utils/constants';

const RestrictedRoute = ({ children }) => {
  const authenticated = isAuthenticated();

  if (authenticated) {
    console.log('✅ Redirecting authenticated user away from login');
    // User is already logged in, redirect to dashboard
    return <Navigate to={DEFAULT_REDIRECT.AUTHENTICATED} replace />;
  }

  // User is not authenticated, allow access to login page
  return children;
};

export default RestrictedRoute;