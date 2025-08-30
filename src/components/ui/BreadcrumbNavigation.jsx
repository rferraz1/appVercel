import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbNavigation = ({ customBreadcrumbs = null }) => {
  const location = useLocation();

  const routeMap = {
    '/scout-analytics-dashboard': {
      label: 'Dashboard',
      parent: null
    },
    '/player-registration-screen': {
      label: 'Cadastro de Jogador',
      parent: '/scout-analytics-dashboard'
    },
    '/login-screen': {
      label: 'Login',
      parent: null
    }
  };

  const generateBreadcrumbs = () => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    const currentRoute = routeMap?.[location?.pathname];
    if (!currentRoute) return [];

    const breadcrumbs = [];
    let current = currentRoute;
    let currentPath = location?.pathname;

    // Build breadcrumb trail
    while (current) {
      breadcrumbs?.unshift({
        label: current?.label,
        path: currentPath,
        isActive: currentPath === location?.pathname
      });

      if (current?.parent) {
        currentPath = current?.parent;
        current = routeMap?.[current?.parent];
      } else {
        break;
      }
    }

    // Add home if not already present and not on login
    if (location?.pathname !== '/login-screen' && breadcrumbs?.[0]?.path !== '/scout-analytics-dashboard') {
      breadcrumbs?.unshift({
        label: 'Início',
        path: '/scout-analytics-dashboard',
        isActive: false
      });
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't show breadcrumbs on login page or if only one item
  if (location?.pathname === '/login-screen' || breadcrumbs?.length <= 1) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
      <Icon name="Home" size={16} className="text-muted-foreground" />
      {breadcrumbs?.map((crumb, index) => (
        <React.Fragment key={crumb?.path}>
          {index > 0 && (
            <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
          )}
          
          {crumb?.isActive ? (
            <span className="font-medium text-foreground" aria-current="page">
              {crumb?.label}
            </span>
          ) : (
            <Link
              to={crumb?.path}
              className="hover:text-foreground transition-smooth"
            >
              {crumb?.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default BreadcrumbNavigation;