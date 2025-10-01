// Polyfill for Node.js global in browser
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Polyfill for better event handling compatibility
if (!window.addEventListener) {
  // Fallback for very old browsers
  console.warn('Browser does not support addEventListener');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);