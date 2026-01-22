import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './AppSelector.css';

const AppSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const apps = [
    {
      id: 'app-a',
      name: 'App A',
      description: 'E-Commerce Module',
      icon: '🛍️',
      path: '/app-a/'
    },
    {
      id: 'app-b',
      name: 'App B',
      description: 'Task Management Module',
      icon: '📋',
      path: '/app-b/'
    },
    {
      id: 'app-c',
      name: 'App C',
      description: 'Analytics Dashboard',
      icon: '📊',
      path: '/app-c/'
    }
  ];

  const handleAppClick = (appPath) => {
    navigate(appPath);
    setIsOpen(false);
  };

  const isActive = (appPath) => {
    return location.pathname.startsWith(appPath);
  };

  return (
    <>
      <button 
        className="app-selector-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Select Application"
      >
        <span className="app-selector-icon">📱</span>
        <span className="app-selector-text">Apps</span>
      </button>

      {isOpen && (
        <>
          <div 
            className="app-selector-overlay" 
            onClick={() => setIsOpen(false)}
          />
          <div className="app-selector-popup">
            <div className="app-selector-header">
              <h3>Select Application</h3>
              <button 
                className="app-selector-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="app-selector-list">
              {apps.map((app) => (
                <div
                  key={app.id}
                  className={`app-selector-item ${isActive(app.path) ? 'active' : ''}`}
                  onClick={() => handleAppClick(app.path)}
                >
                  <div className="app-selector-item-icon">{app.icon}</div>
                  <div className="app-selector-item-content">
                    <div className="app-selector-item-name">{app.name}</div>
                    <div className="app-selector-item-description">{app.description}</div>
                  </div>
                  {isActive(app.path) && (
                    <div className="app-selector-item-badge">Active</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default AppSelector;
