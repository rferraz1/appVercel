import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const UserControls = ({ 
  user = { name: 'Scout', role: 'Usuário', avatar: null },
  onLogout,
  showUserInfo = true,
  variant = 'default'
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    setIsDropdownOpen(false);
    if (onLogout) {
      onLogout();
    } else {
      console.log('Logout clicked');
    }
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  if (variant === 'minimal') {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={handleLogout}
        iconName="LogOut"
        iconSize={16}
        className="text-muted-foreground hover:text-foreground"
      >
        Sair
      </Button>
    );
  }

  if (variant === 'icon-only') {
    return (
      <div className="relative" ref={dropdownRef}>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleDropdown}
          className="relative"
        >
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            {user?.avatar ? (
              <img 
                src={user?.avatar} 
                alt={user?.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <Icon name="User" size={16} className="text-primary-foreground" />
            )}
          </div>
        </Button>
        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md elevation-2 z-50">
            <div className="px-4 py-3 border-b border-border">
              <p className="text-sm font-medium text-popover-foreground">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.role}</p>
            </div>
            <div className="py-1">
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              >
                <Icon name="LogOut" size={16} />
                <span>Sair do sistema</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-3">
      {showUserInfo && (
        <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-muted rounded-md">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            {user?.avatar ? (
              <img 
                src={user?.avatar} 
                alt={user?.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <Icon name="User" size={16} className="text-primary-foreground" />
            )}
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-foreground">{user?.name}</p>
            {user?.role && (
              <p className="text-xs text-muted-foreground -mt-0.5">{user?.role}</p>
            )}
          </div>
        </div>
      )}
      <div className="relative" ref={dropdownRef}>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleDropdown}
          iconName="MoreVertical"
          iconSize={16}
          className="text-muted-foreground hover:text-foreground"
        />

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md elevation-2 z-50">
            <div className="py-1">
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              >
                <Icon name="LogOut" size={16} />
                <span>Sair do sistema</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserControls;