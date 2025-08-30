import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const NavigationMenu = ({ 
  items = [],
  orientation = 'horizontal',
  variant = 'default',
  className = ''
}) => {
  const location = useLocation();

  const defaultItems = [
    {
      label: 'Dashboard',
      path: '/scout-analytics-dashboard',
      icon: 'BarChart3',
      tooltip: 'Painel de análise de scout'
    },
    {
      label: 'Cadastro',
      path: '/player-registration-screen',
      icon: 'UserPlus',
      tooltip: 'Cadastro de jogador'
    }
  ];

  const navigationItems = items?.length > 0 ? items : defaultItems;

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'sidebar':
        return 'flex-col space-y-1';
      case 'tabs':
        return 'border-b border-border';
      default:
        return orientation === 'vertical' ? 'flex-col space-y-1' : 'flex-row space-x-1';
    }
  };

  const getItemClasses = (isActive) => {
    const baseClasses = 'flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth';
    
    if (variant === 'tabs') {
      return `${baseClasses} border-b-2 rounded-none ${
        isActive
          ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
      }`;
    }

    return `${baseClasses} ${
      isActive
        ? 'bg-primary text-primary-foreground'
        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
    }`;
  };

  return (
    <nav className={`flex ${getVariantClasses()} ${className}`} role="navigation">
      {navigationItems?.map((item) => (
        <Link
          key={item?.path}
          to={item?.path}
          className={getItemClasses(isActivePath(item?.path))}
          title={item?.tooltip}
          aria-current={isActivePath(item?.path) ? 'page' : undefined}
        >
          {item?.icon && (
            <Icon 
              name={item?.icon} 
              size={18} 
              className={orientation === 'vertical' ? 'flex-shrink-0' : ''} 
            />
          )}
          <span className={orientation === 'vertical' ? 'truncate' : ''}>{item?.label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default NavigationMenu;