# Dashboard Layout Components

Reusable dashboard layout system for ReviveRide supporting Customer, Provider, and Admin roles.

## Components

### DashboardLayout
Main layout wrapper component that provides sidebar, header, and content area.

### DashboardSidebar
Role-based navigation sidebar with different menu items for each user type.

### DashboardHeader
Top navigation bar with search, notifications, and user menu.

## Usage

### Basic Usage

```jsx
import DashboardLayout from '../components/Layout/DashboardLayout';

const MyDashboard = () => {
  return (
    <DashboardLayout 
      role="customer"
      userName="John Doe"
      userEmail="john@example.com"
    >
      <div>
        {/* Your dashboard content */}
      </div>
    </DashboardLayout>
  );
};
```

### Props

#### DashboardLayout Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Page content to render |
| `role` | 'customer' \| 'provider' \| 'admin' | 'customer' | User role for navigation |
| `userName` | string | 'User' | User's display name |
| `userEmail` | string | '' | User's email address |

### Role-Based Navigation

Each role has different navigation items:

#### Customer
- Dashboard
- My Services
- My Vehicles
- Calendar
- Service History
- Settings

#### Provider
- Dashboard
- Service Requests
- Schedule
- Customers
- Analytics
- Settings

#### Admin
- Dashboard
- All Services
- All Vehicles
- All Customers
- Providers
- Analytics
- Settings

## Features

- ✅ Role-based navigation
- ✅ Responsive design (mobile-first)
- ✅ Mobile sidebar with overlay
- ✅ Search functionality
- ✅ Notifications
- ✅ User menu dropdown
- ✅ Logout functionality
- ✅ Accessibility support (ARIA labels)
- ✅ Smooth transitions and animations

## Example Implementation

```jsx
import React from 'react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import StatCard from '../components/StatCard';

const CustomerDashboard = () => {
  return (
    <DashboardLayout 
      role="customer"
      userName="John Smith"
      userEmail="john.smith@email.com"
    >
      <div className="space-y-6">
        <h1>Welcome Back!</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard title="Vehicles" value="2" />
          <StatCard title="Services" value="5" />
          <StatCard title="Total Spent" value="$1,250" />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CustomerDashboard;
```

## Customization

The layout components can be customized by:
1. Modifying navigation items in `DashboardSidebar.jsx`
2. Adjusting header features in `DashboardHeader.jsx`
3. Changing styling via Tailwind classes
4. Extending props for additional functionality

