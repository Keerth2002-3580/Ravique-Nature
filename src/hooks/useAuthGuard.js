import { useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '../context/UserContext';

/**
 * Hook to guard actions that require authentication
 * Returns a function that wraps any action and checks auth first
 */
export const useAuthGuard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useUser();

  // Check both user object and auth_token
  const isAuthenticated = Boolean(user && localStorage.getItem('auth_token'));

  /**
   * Wraps an action function with authentication check
   * @param {Function} actionFn - The function to execute if authenticated
   * @param {Object} options - Optional configuration
   * @param {string} options.message - Custom message to show (if toast is available)
   * @returns {Function} - Wrapped function that checks auth before executing
   */
  const requireAuth = (actionFn, options = {}) => {
    return (...args) => {
      if (!isAuthenticated) {
        // Redirect to login with return path
        navigate('/login', { 
          state: { 
            from: location.pathname,
            message: options.message || 'Please login to continue'
          } 
        });
        return;
      }
      
      // User is authenticated, execute the action
      actionFn(...args);
    };
  };

  return {
    isAuthenticated,
    requireAuth
  };
};
