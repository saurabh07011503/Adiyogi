import { Navigate } from 'react-router-dom';

/**
 * PrivateRoute – wraps admin pages. Redirects to /admin if no token found.
 */
const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('adminToken');
    return token ? children : <Navigate to="/admin" replace />;
};

export default PrivateRoute;
