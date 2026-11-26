import React from '/vendor/react-shim.mjs';
import { createRoot } from '/vendor/react-dom-shim.mjs';
import App from './App.js';
createRoot(document.getElementById('root')).render(React.createElement(App, null));
