import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from './main.jsx';
import './styles.css';

hydrateRoot(document.getElementById('root'), <App />);
