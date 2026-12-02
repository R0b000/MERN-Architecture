import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider, App as AntApp } from 'antd';
import { AuthProvider } from '../Auth.Client/context/AuthContext';
import { ToastProvider } from '../portfolio.client/components/toast/ToastContext';
import { RouteRenderer } from 'shared-ui/router/RouteRenderer';
import { PortfolioRoutes } from '../portfolio.client/routes/routes';
import { LoginPage } from '../Auth.Client/components/login/LoginPage';
import { RegisterPage } from '../Auth.Client/components/register/RegisterPage';
import type { RouteConfig } from 'shared-ui/router/RouteRenderer.types';
import './global.css';

const combinedRoutes: RouteConfig = {
  layout: '',
  routes: [
    ...PortfolioRoutes.routes,
    { path: 'login', element: LoginPage },
    { path: 'register', element: RegisterPage },
  ],
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#0096C7',
          borderRadius: 8,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          colorBgBase: '#ffffff',
          colorTextBase: '#1e293b',
          colorBorder: '#e2e8f0',
        },
      }}
    >
      <AntApp>
        <BrowserRouter>
          <AuthProvider>
            <ToastProvider>
              <React.Suspense
                fallback={
                  <div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center font-sans">
                    <div className="text-center space-y-4">
                      <div className="w-10 h-10 border-4 border-[#0096C7] border-t-transparent rounded-full animate-spin mx-auto" />
                      <span className="text-xs text-slate-500 tracking-wider font-medium">
                        Loading Workspace...
                      </span>
                    </div>
                  </div>
                }
              >
                <RouteRenderer config={combinedRoutes} />
              </React.Suspense>
            </ToastProvider>
          </AuthProvider>
        </BrowserRouter>
      </AntApp>
    </ConfigProvider>
  </React.StrictMode>
);
