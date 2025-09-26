import React from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import routepage from './route/index';
import './index.css'; // Tailwind or custom CSS

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={routepage} />
  </React.StrictMode>
);
