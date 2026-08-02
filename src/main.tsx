import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

import { Theme } from '@radix-ui/themes';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthProvider.tsx';

type ThemeAppearance = 'light' | 'dark' | 'inherit';
const themeAppearence = localStorage.getItem('theme') as ThemeAppearance | null;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme
      radius="full"
      accentColor="green"
      appearance={themeAppearence ?? 'inherit'}
    >
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </Theme>
  </StrictMode>,
);
