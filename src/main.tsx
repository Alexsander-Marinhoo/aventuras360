import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './style.css';

const el = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Em produção o HTML já vem pré-renderizado: apenas "hidratamos".
if (el.firstElementChild) hydrateRoot(el, app);
else createRoot(el).render(app);
