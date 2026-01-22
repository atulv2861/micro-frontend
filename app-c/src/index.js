import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

let rootInstance = null;

// Mount function for container to use
window.renderAppC = (containerId, history) => {
  const container = document.getElementById(containerId);
  if (container) {
    rootInstance = ReactDOM.createRoot(container);
    rootInstance.render(<App history={history} />);
  }
};

// Unmount function for cleanup
window.unmountAppC = (containerId) => {
  if (rootInstance) {
    rootInstance.unmount();
    rootInstance = null;
  }
};

// If running standalone (not in container)
// Only run this if we're actually on the standalone page
if (document.getElementById('app-c-root') && !document.getElementById('app-c-container')) {
  const rootElement = document.getElementById('app-c-root');
  if (rootElement) {
    rootInstance = ReactDOM.createRoot(rootElement);
    rootInstance.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}
