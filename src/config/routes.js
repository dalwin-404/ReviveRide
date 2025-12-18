/**
 * Application routes configuration
 * Centralized routing configuration for the ReviveRide application
 */

// Public routes (no authentication required)
export const publicRoutes = [
  {
    path: '/',
    name: 'Home',
    component: 'LandingPage',
  },
  {
    path: '/login',
    name: 'Login',
    component: 'Login',
  },
  {
    path: '/signup',
    name: 'Sign Up',
    component: 'Signup',
  },
];

// Protected routes (authentication required)
export const protectedRoutes = [
  {
    path: '/dashboard/customer',
    name: 'Customer Dashboard',
    component: 'CustomerDashboard',
    role: 'customer',
  },
  {
    path: '/dashboard/provider',
    name: 'Provider Dashboard',
    component: 'ProviderDashboard',
    role: 'provider',
  },
  {
    path: '/dashboard/admin',
    name: 'Admin Dashboard',
    component: 'AdminDashboard',
    role: 'admin',
  },
];

// Legacy dashboard routes (redirect to customer dashboard)
export const legacyRoutes = [
  {
    path: '/dashboard',
    redirectTo: '/dashboard/customer',
  },
  {
    path: '/services',
    redirectTo: '/dashboard/customer',
  },
  {
    path: '/vehicles',
    redirectTo: '/dashboard/customer',
  },
  {
    path: '/customers',
    redirectTo: '/dashboard/customer',
  },
  {
    path: '/calendar',
    redirectTo: '/dashboard/customer',
  },
  {
    path: '/settings',
    redirectTo: '/dashboard/customer',
  },
];

// All routes combined
export const allRoutes = [
  ...publicRoutes,
  ...protectedRoutes,
];

/**
 * Get route by path
 * @param {string} path - Route path
 * @returns {Object|null} Route object or null
 */
export const getRouteByPath = (path) => {
  return allRoutes.find((route) => route.path === path) || null;
};

/**
 * Get routes by role
 * @param {string} role - User role (customer, provider, admin)
 * @returns {Array} Array of routes for the role
 */
export const getRoutesByRole = (role) => {
  return protectedRoutes.filter((route) => route.role === role);
};

