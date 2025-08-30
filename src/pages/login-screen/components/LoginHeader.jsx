import React from 'react';
import { Link } from 'react-router-dom';


const LoginHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/login-screen" className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-primary-foreground"
                fill="currentColor"
              >
                <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">VascoBase</h1>
              <p className="text-xs text-muted-foreground -mt-1">Scout</p>
            </div>
          </Link>

          {/* System Status */}
          <div className="hidden sm:flex items-center space-x-2 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full status-pulse"></div>
              <span>Sistema Online</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LoginHeader;