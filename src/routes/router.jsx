/* eslint-disable import/no-cycle */
import { lazy } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import Profile from 'src/pages/profile/profile';
import DashboardLayout from 'src/layouts/dashboard';
import ForgetPassword from 'src/pages/forgot-password';
import ResetPasswordPage from 'src/pages/reset-password';

export const LoginPage = lazy(() => import('src/pages/login'));
export const DashboardApp = lazy(() => import('src/pages/app'));
export const ChatApp = lazy(() => import('src/pages/chat'));

export const Page404 = lazy(() => import('src/pages/page-not-found'));

// ----------------------------------------------------------------------

export default function Router() {
  const routes = useRoutes([
    {
      element: (
        <DashboardLayout>
          <Outlet />
        </DashboardLayout>
      ),
      children: [
        { path: 'dashboard', element: <DashboardApp /> },
        { path: 'capline-gpt', element: <ChatApp /> },
        { path: 'profile', element: <Profile /> },
      ],
    },
    {
      path: '/',
      element: <LoginPage />,
      index: true,
    },
    {
      path: '404',
      element: <Page404 />,
    },
    {
      path: '/forgot-password',
      element: <ForgetPassword />,
    },
    {
      path: '/reset-password',
      element: <ResetPasswordPage />,
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ]);

  return routes;
}
