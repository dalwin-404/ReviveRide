# React Router Setup for ReviveRide

## Overview
Complete React Router configuration with routes for landing page, authentication, and role-based dashboards.

## Routes

### Public Routes
- `/` - Landing page
- `/login` - Login page
- `/signup` - Sign up page

### Protected Routes (Role-based)
- `/dashboard/customer` - Customer Dashboard
- `/dashboard/provider` - Provider Dashboard
- `/dashboard/admin` - Admin Dashboard

### Legacy Routes (Backward Compatibility)
- `/dashboard` - Redirects to `/dashboard/customer`
- `/services` - Service Requests (with MainLayout)
- `/vehicles` - Vehicles (with MainLayout)
- `/customers` - Customers (with MainLayout)
- `/calendar` - Calendar (with MainLayout)
- `/settings` - Settings (with MainLayout)

## File Structure

```
src/
├── App.jsx                          # Main routing configuration
├── config/
│   └── routes.js                    # Route configuration file
├── pages/
│   ├── LandingPage.jsx             # Landing page
│   ├── Login.jsx                   # Login page
│   ├── Signup.jsx                  # Sign up page
│   ├── dashboards/
│   │   ├── CustomerDashboard.jsx   # Customer dashboard
│   │   ├── ProviderDashboard.jsx   # Provider dashboard
│   │   └── AdminDashboard.jsx     # Admin dashboard
│   └── RoutingExample.jsx         # Example navigation page
└── components/
    └── Navigation/
        └── ExampleLinks.jsx        # Example navigation links component
```

## Usage Examples

### Using Link Component
```jsx
import { Link } from 'react-router-dom';

<Link to="/dashboard/customer">Go to Dashboard</Link>
```

### Using useNavigate Hook
```jsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/dashboard/customer');

// With replace (no history entry)
navigate('/login', { replace: true });
```

### Programmatic Navigation
```jsx
// In Login component after successful authentication
const navigate = useNavigate();
navigate('/dashboard/customer');
```

## Navigation Links

The landing page navbar includes links to:
- Login page (`/login`)
- Sign up page (`/signup`)

All dashboard pages are accessible via their respective routes.

## Route Configuration

The `src/config/routes.js` file contains:
- `publicRoutes` - Routes accessible without authentication
- `protectedRoutes` - Routes requiring authentication (role-based)
- `legacyRoutes` - Routes for backward compatibility
- Helper functions for route management

## Authentication Flow

1. User visits landing page (`/`)
2. Clicks "Login" or "Sign Up"
3. After authentication, redirected to appropriate dashboard:
   - Customer → `/dashboard/customer`
   - Provider → `/dashboard/provider`
   - Admin → `/dashboard/admin`

## Notes

- All routes are configured in `App.jsx`
- Route configuration is centralized in `src/config/routes.js`
- Example navigation patterns are demonstrated in `ExampleLinks.jsx`
- 404 routes redirect to landing page

