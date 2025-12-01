import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import axios from 'axios';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import { QueryProvider } from './providers/QueryProvider.jsx';

import { App as AntdApp } from 'antd';
import { HelmetProvider } from 'react-helmet-async';

axios.defaults.baseURL =
  import.meta.env.VITE_APP_ENVIRONMENT === 'development'
    ? import.meta.env.VITE_APP_LOCALHOST_BASE_URL
    : import.meta.env.VITE_APP_BASE_URL;

axios.defaults.withCredentials = true;

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <AntdApp>
      <BrowserRouter>
        <QueryProvider>
          <ErrorBoundary>
            <ConfigProvider
              theme={{
                token: {
                  fontFamily: 'Roboto',
                  colorPrimary: '#4678EE',
                  borderRadius: 6,
                  colorBorder: '#b2b2b2',
                  fontSize: 14,
                  components: {
                    Button: {
                      borderRadius: 6,
                    },
                    Input: {
                      borderRadius: 6,
                    },
                    Select: {
                      borderRadius: 6,
                    },
                    InputNumber: {
                      borderRadius: 6,
                    },
                    DatePicker: {
                      borderRadius: 6,
                    },
                    Card: {
                      borderRadius: 8,
                      colorBorder: '#b2b2b2',
                    },
                  },
                },
              }}
            >
              <App />
            </ConfigProvider>
          </ErrorBoundary>
        </QueryProvider>
      </BrowserRouter>
    </AntdApp>
  </HelmetProvider>
);
