import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

let rootInstance = null;

window.renderAppC1 = (containerId, history) => {
  const container = document.getElementById(containerId);
  if (container) {
    rootInstance = ReactDOM.createRoot(container);
    rootInstance.render(<App history={history} />);
  }
};

window.unmountAppC1 = (containerId) => {
  if (rootInstance) {
    rootInstance.unmount();
    rootInstance = null;
  }
};

if (document.getElementById('app-c1-root') && !document.getElementById('app-c1-container')) {
  const rootElement = document.getElementById('app-c1-root');
  if (rootElement) {
    rootInstance = ReactDOM.createRoot(rootElement);
    rootInstance.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}
