import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import './assets/style.scss';
import { AuthProvider } from './components/context/Auth.jsx';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
