import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PublicRoute = ({ children }) => {
  const token = useSelector((state) => state.auth?.token);
  const location = useLocation();

  // ✅ If already logged in → redirect to previous or home
  if (token) {
    const redirectPath = location.state?.from || '/';
    return <Navigate to={redirectPath} replace />;
  }

  // ❌ Not logged in → allow access (login page)
  return children;
};

export default PublicRoute;
