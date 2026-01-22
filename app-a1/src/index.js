import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

let rootInstance = null;

// Mount function for container to use
window.renderAppA1 = (containerId, history) => {
  const container = document.getElementById(containerId);
  if (container) {
    rootInstance = ReactDOM.createRoot(container);
    rootInstance.render(<App history={history} />);
  }
};

// Unmount function for cleanup
window.unmountAppA1 = (containerId) => {
  if (rootInstance) {
    rootInstance.unmount();
    rootInstance = null;
  }
};

// If running standalone (not in container)
if (document.getElementById('app-a1-root') && !document.getElementById('app-a1-container')) {
  const rootElement = document.getElementById('app-a1-root');
  if (rootElement) {
    rootInstance = ReactDOM.createRoot(rootElement);
    rootInstance.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}
