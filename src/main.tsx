import React from 'react';
import { createRoot } from 'react-dom/client';

// src/App.tsx (or main.tsx)
import '@fontsource-variable/inter';
import './theme/variables.css';
import './theme/default.css';
import './App.css';

import App from './App';
import ContextProvider from './context/ContextProvider';

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <ContextProvider>
    <App />
  </ContextProvider>,
);
