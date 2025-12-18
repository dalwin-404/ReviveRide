import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Mail, Lock, Eye, EyeOff } from 'lucide-react';

/**
 * Login page component
 * Handles user authentication
 */
const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState('customer'); // customer, provider, admin

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock authentication - redirect based on user type
    if (userType === 'customer') {
      navigate('/dashboard/customer');
    } else if (userType === 'provider') {
      navigate('/dashboard/provider');
    } else if (userType === 'admin') {
      navigate('/dashboard/admin');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="glass-auth-page">
      {/* Animated Background */}
      <div className="glass-auth-bg">
        <div className="glass-auth-bg__gradient"></div>
        <div className="glass-auth-bg__shape glass-auth-bg__shape--1"></div>
        <div className="glass-auth-bg__shape glass-auth-bg__shape--2"></div>
        <div className="glass-auth-bg__shape glass-auth-bg__shape--3"></div>
      </div>

      <div className="glass-auth-container">
        {/* Logo */}
        <div className="glass-auth-header">
          <Link to="/" className="glass-auth-logo">
            <div className="glass-auth-logo__icon">
              <Car className="text-white" size={28} />
            </div>
            <span className="glass-auth-logo__text">ReviveRide</span>
          </Link>
          <h1 className="glass-auth-title">Welcome Back</h1>
          <p className="glass-auth-subtitle">Sign in to your account to continue</p>
        </div>

        <div className="glass-card">
          <div className="glass-card__content">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* User Type Selection */}
              <div className="glass-form-group">
                <label className="glass-label">I am a</label>
                <div className="glass-user-type-grid">
                  {['customer', 'provider', 'admin'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setUserType(type)}
                      className={`glass-user-type-btn ${userType === type ? 'glass-user-type-btn--active' : ''}`}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Email Input */}
              <div className="glass-form-group">
                <label className="glass-label">Email Address</label>
                <div className="glass-input-wrapper">
                  <Mail className="glass-input-icon" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="glass-input"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="glass-form-group">
                <label className="glass-label">Password</label>
                <div className="glass-input-wrapper">
                  <Lock className="glass-input-icon" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="glass-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="glass-password-toggle"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="glass-form-row">
                <label className="glass-checkbox-label">
                  <input type="checkbox" className="glass-checkbox" />
                  <span>Remember me</span>
                </label>
                <Link to="/forgot-password" className="glass-link">
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button type="submit" className="glass-button glass-button--primary">
                Sign In
              </button>
            </form>

            {/* Social Login Buttons */}
            <div className="glass-social-login">
              <button
                type="button"
                onClick={() => {
                  // Handle Google login
                  console.log('Google login clicked');
                }}
                className="glass-social-btn glass-social-btn--google"
              >
                <svg className="glass-social-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  // Handle Facebook login
                  console.log('Facebook login clicked');
                }}
                className="glass-social-btn glass-social-btn--facebook"
              >
                <svg className="glass-social-icon" viewBox="0 0 24 24" width="20" height="20" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Continue with Facebook</span>
              </button>
            </div>

            {/* Divider */}
            <div className="glass-divider">
              <div className="glass-divider__line"></div>
              <span className="glass-divider__text">OR</span>
              <div className="glass-divider__line"></div>
            </div>

            {/* Sign Up Link */}
            <div className="glass-auth-footer">
              <p className="glass-auth-footer__text">
                Don't have an account?{' '}
                <Link to="/signup" className="glass-auth-footer__link">
                  Sign up for free
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="glass-auth-back">
          <Link to="/" className="glass-auth-back__link">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

