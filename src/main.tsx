import React from 'react';
import { createRoot } from 'react-dom/client';
import 'leaflet/dist/leaflet.css';
import './style.css';
import App from './App';
import { AuthorizedAudioProvider } from './authorizedAudio';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthorizedAudioProvider>
      <App />
    </AuthorizedAudioProvider>
  </React.StrictMode>,
);
