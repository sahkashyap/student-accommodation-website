import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Mounts the React app into <div id="react-root"></div>.
// In the standalone Vite dev server this div lives in index.html.
// When embedded into the PHP project, the same mount point exists
// as a commented-out <div id="react-root"> inside index.php —
// uncomment it and include the built script tag to activate it there.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
