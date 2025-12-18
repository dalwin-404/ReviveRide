import React, { useState } from 'react';
import { Menu, Bell, Search, User, ChevronDown, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * Dashboard Header component
 * Top navigation bar for dashboards with role-specific features
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onMenuClick - Menu button click handler
 * @param {string} props.role - User role ('customer', 'provider', 'admin')
 * @param {string} props.userName - User name to display
 * @param {string} props.userEmail - User email to display
 */
const DashboardHeader = ({ 
  onMenuClick, 
  role = 'customer',
  userName = 'User',
  userEmail = ''
}) => {
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Role-specific search placeholder
  const getSearchPlaceholder = () => {
    const placeholders = {
      customer: 'Search services, vehicles...',
      provider: 'Search requests, customers...',
      admin: 'Search everything...',
    };
    return placeholders[role] || placeholders.customer;
  };
  
  // Role-specific badge color
  const getRoleBadgeColor = () => {
    const colors = {
      customer: 'bg-green-100 text-green-700',
      provider: 'bg-blue-100 text-blue-700',
      admin: 'bg-red-100 text-red-700',
    };
    return colors[role] || colors.customer;
  };
  
  const handleLogout = () => {
    // In a real app, this would clear auth state
    navigate('/');
  };
  
  const handleSearch = (e) => {
    e.preventDefault();
    // In a real app, this would trigger search functionality
    console.log('Search:', searchQuery);
  };
  
  return (
    <header 
      className="sticky top-0 z-30 bg-white border-b border-gray-200 h-16 shadow-sm"
      role="banner"
    >
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left section - Menu button for mobile */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
          aria-label="Toggle sidebar menu"
        >
          <Menu size={24} />
        </button>
        
        {/* Search bar - hidden on mobile, visible on desktop */}
        <form 
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-md mx-4"
        >
          <div className="relative w-full">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder={getSearchPlaceholder()}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              aria-label="Search"
            />
          </div>
        </form>
        
        {/* Right section - Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Notifications */}
          <button
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors relative focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" aria-hidden="true"></span>
          </button>
          
          {/* Role Badge - Mobile only */}
          <div className="md:hidden">
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getRoleBadgeColor()}`}>
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </span>
          </div>
          
          {/* User profile menu */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="User menu"
              aria-expanded={isUserMenuOpen}
            >
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <User size={18} className="text-primary-600" aria-hidden="true" />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-gray-900">{userName}</p>
                {userEmail && (
                  <p className="text-xs text-gray-500">{userEmail}</p>
                )}
              </div>
              <ChevronDown 
                size={16} 
                className={`hidden sm:block text-gray-400 transition-transform duration-200 ${
                  isUserMenuOpen ? 'transform rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            
            {/* User dropdown menu */}
            {isUserMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsUserMenuOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="text-sm font-medium text-gray-900">{userName}</p>
                    {userEmail && (
                      <p className="text-xs text-gray-500 truncate">{userEmail}</p>
                    )}
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium ${getRoleBadgeColor()}`}>
                      {role.charAt(0).toUpperCase() + role.slice(1)}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      navigate(`/dashboard/${role}/settings`);
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    aria-label="Go to settings"
                  >
                    <Settings size={16} aria-hidden="true" />
                    <span>Settings</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors"
                    aria-label="Logout"
                  >
                    <LogOut size={16} aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;

