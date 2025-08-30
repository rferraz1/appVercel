import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const GlobalHeader = ({ isCollapsed = false, onToggleCollapse }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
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

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    // Logout functionality would be implemented here
    console.log('Logout clicked');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 vasco-header-bg border-b border-accent elevation-2">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-4">
          <Link to="/scout-analytics-dashboard" className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-accent rounded-lg shadow-md">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-white"
                fill="currentColor"
              >
                <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-white">VascoBase</h1>
              <p className="text-xs text-gray-300 -mt-1">Scout Cruzmaltino</p>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                isActivePath(item?.path)
                  ? 'bg-accent text-white shadow-md'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
              title={item?.tooltip}
            >
              <Icon name={item?.icon} size={18} />
              <span>{item?.label}</span>
            </Link>
          ))}
        </nav>

        {/* User Controls */}
        <div className="flex items-center space-x-3">
          {/* Desktop User Menu */}
          <div className="hidden md:flex items-center space-x-2">
            <div className="flex items-center space-x-2 px-3 py-2 bg-white/10 rounded-md backdrop-blur-sm">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center shadow-sm">
                <Icon name="User" size={16} className="text-white" />
              </div>
              <span className="text-sm font-medium text-white">Scout</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              iconName="LogOut"
              iconSize={16}
              className="text-gray-300 hover:text-white hover:bg-white/10"
            >
              Sair
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="md:hidden text-gray-300 hover:text-white hover:bg-white/10"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-sm border-t border-accent/30 elevation-3">
          <nav className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-md text-sm font-medium transition-smooth ${
                  isActivePath(item?.path)
                    ? 'bg-accent text-white shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon name={item?.icon} size={20} />
                <span>{item?.label}</span>
              </Link>
            ))}
            
            {/* Mobile User Section */}
            <div className="pt-4 mt-4 border-t border-gray-600">
              <div className="flex items-center space-x-3 px-4 py-3 bg-white/10 rounded-md mb-2">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Icon name="User" size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Scout</p>
                  <p className="text-xs text-gray-300">Usuário ativo</p>
                </div>
              </div>
              <Button
                variant="ghost"
                onClick={handleLogout}
                iconName="LogOut"
                iconPosition="left"
                iconSize={16}
                className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/10"
              >
                Sair do sistema
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default GlobalHeader;