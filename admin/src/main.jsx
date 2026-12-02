import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import axios from 'axios';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import { QueryProvider } from './providers/QueryProvider.jsx';
import { ThemeProvider } from './theme/ThemeProvider.jsx';

import { App as AntdApp } from 'antd';
import { HelmetProvider } from 'react-helmet-async';

axios.defaults.baseURL =
  import.meta.env.VITE_APP_ENVIRONMENT === 'development'
    ? import.meta.env.VITE_APP_LOCALHOST_BASE_URL
    : import.meta.env.VITE_APP_BASE_URL;

axios.defaults.withCredentials = true;

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <ThemeProvider>
      <AntdApp>
        <BrowserRouter>
          <QueryProvider>
            <ErrorBoundary>
              <App />
            </ErrorBoundary>
          </QueryProvider>
        </BrowserRouter>
      </AntdApp>
    </ThemeProvider>
  </HelmetProvider>
);
