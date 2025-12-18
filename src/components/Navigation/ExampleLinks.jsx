import React from 'react';
import { Link } from 'react-router-dom';
import { Home, LogIn, UserPlus, LayoutDashboard, Shield } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../Card';

/**
 * Example Navigation Links component
 * Demonstrates routing navigation patterns
 */
const ExampleLinks = () => {
  const linkGroups = [
    {
      title: 'Public Routes',
      links: [
        { to: '/', label: 'Landing Page', icon: Home },
        { to: '/login', label: 'Login', icon: LogIn },
        { to: '/signup', label: 'Sign Up', icon: UserPlus },
      ],
    },
    {
      title: 'Dashboard Routes',
      links: [
        { to: '/dashboard/customer', label: 'Customer Dashboard', icon: LayoutDashboard },
        { to: '/dashboard/provider', label: 'Provider Dashboard', icon: LayoutDashboard },
        { to: '/dashboard/admin', label: 'Admin Dashboard', icon: Shield },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Navigation Examples</h2>
        <p className="text-gray-600">
          Example links demonstrating React Router navigation patterns
        </p>
      </div>

      {linkGroups.map((group, groupIndex) => (
        <Card key={groupIndex}>
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-900">{group.title}</h3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.links.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all group"
                  >
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                      <Icon
                        size={20}
                        className="text-primary-600 group-hover:text-white transition-colors"
                      />
                    </div>
                    <span className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </CardBody>
        </Card>
      ))}

      {/* Code Example */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Usage Example</h3>
        </CardHeader>
        <CardBody>
          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-gray-100">
              <code>{`import { Link, useNavigate } from 'react-router-dom';

// Using Link component
<Link to="/dashboard/customer">Go to Dashboard</Link>

// Using useNavigate hook
const navigate = useNavigate();
navigate('/dashboard/customer');

// With replace (no history entry)
navigate('/login', { replace: true });`}</code>
            </pre>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default ExampleLinks;

