import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const LoginForm = ({ onToggleMode }) => {
  const { signIn, signUp } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    displayName: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form inputs
  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Display name validation for sign up
    if (isSignUp && !formData.displayName.trim()) {
      newErrors.displayName = 'Display name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      if (isSignUp) {
        await signUp(formData.email, formData.password, formData.displayName);
      } else {
        await signIn(formData.email, formData.password);
      }
      // Redirect will be handled by the router
    } catch (error) {
      console.error('Authentication error:', error);
      
      // Handle specific Firebase auth errors
      switch (error.code) {
        case 'auth/user-not-found':
          setAuthError('No account found with this email address');
          break;
        case 'auth/wrong-password':
          setAuthError('Incorrect password');
          break;
        case 'auth/email-already-in-use':
          setAuthError('An account with this email already exists');
          break;
        case 'auth/weak-password':
          setAuthError('Password is too weak');
          break;
        default:
          setAuthError('Authentication failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle between sign in and sign up modes
  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setFormData({ email: '', password: '', displayName: '' });
    setErrors({});
    setAuthError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Display Name field (only for sign up) */}
      {isSignUp && (
        <div>
          <label htmlFor="displayName" className="block text-sm font-semibold text-white mb-2 font-sans">
            Display Name
          </label>
          <input
            type="text"
            id="displayName"
            name="displayName"
            value={formData.displayName}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00B4D8] focus:border-[#00B4D8] transition-all duration-200 font-sans ${
              errors.displayName ? 'border-red-400 bg-red-50/20' : 'border-white/30 hover:border-[#00B4D8]/60 bg-white/10 backdrop-blur-sm'
            }`}
            placeholder="Enter your name"
          />
          {errors.displayName && (
            <p className="mt-2 text-sm text-red-600 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              {errors.displayName}
            </p>
          )}
        </div>
      )}

      {/* Email field */}
      <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-white mb-2 font-sans">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00B4D8] focus:border-[#00B4D8] transition-all duration-200 font-sans ${
              errors.email ? 'border-red-400 bg-red-50/20' : 'border-white/30 hover:border-[#00B4D8]/60 bg-white/10 backdrop-blur-sm'
            }`}
          placeholder="Enter your email"
        />
                  {errors.email && (
            <p className="mt-2 text-sm text-red-600 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              {errors.email}
            </p>
          )}
      </div>

      {/* Password field */}
      <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-white mb-2 font-sans">
          Password
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00B4D8] focus:border-[#00B4D8] transition-all duration-200 font-sans ${
              errors.password ? 'border-red-400 bg-red-50/20' : 'border-white/30 hover:border-[#00B4D8]/60 bg-white/10 backdrop-blur-sm'
            }`}
          placeholder="Enter your password"
        />
                  {errors.password && (
            <p className="mt-2 text-sm text-red-600 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              {errors.password}
            </p>
          )}
      </div>

      {/* Authentication error */}
      {authError && (
        <div className="p-4 bg-red-50/80 border-2 border-red-200 rounded-xl backdrop-blur-sm">
          <p className="text-sm text-red-700 text-center font-medium">{authError}</p>
        </div>
      )}

      {/* Submit button with Teal-Blue Gradient */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white py-3 px-4 rounded-xl font-semibold hover:from-[#0096C7] hover:to-[#005F8A] focus:outline-none focus:ring-2 focus:ring-[#00B4D8] focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            {isSignUp ? 'Creating Account...' : 'Signing In...'}
          </div>
        ) : (
          isSignUp ? 'Create Account' : 'Sign In'
        )}
      </button>

      {/* Toggle mode */}
      <div className="text-center">
        <button
          type="button"
          onClick={toggleMode}
          className="text-white/80 hover:text-white text-sm font-medium transition-colors hover:underline decoration-white/60 underline-offset-2 font-sans"
        >
          {isSignUp 
            ? 'Already have an account? Sign In' 
            : "Don't have an account? Sign Up"
          }
        </button>
      </div>
    </form>
  );
};

export default LoginForm; 