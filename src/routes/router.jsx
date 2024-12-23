/* eslint-disable import/no-cycle */
import { lazy } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import Users from 'src/pages/admin/users';
import Teams from 'src/pages/admin/teams';
import Chats from 'src/pages/admin/chats';
import Profile from 'src/pages/profile/profile';
import RbacRoles from 'src/pages/admin/rbac-roles';
import DashboardLayout from 'src/layouts/dashboard';
import ForgetPassword from 'src/pages/forgot-password';
import ResetPasswordPage from 'src/pages/reset-password';
import AnalyticsView from 'src/pages/analytics/analytics';
import RbacPermissions from 'src/pages/admin/rbac-permissions';
import ModifyMapping from 'src/pages/admin/permissions-mapping';

export const LoginPage = lazy(() => import('src/pages/login'));
export const PatientSearch = lazy(() => import('src/pages/app'));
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
        { path: 'analytics', element: <AnalyticsView /> },
        { path: 'patient-search', element: <PatientSearch /> },
        { path: 'capline-gpt', element: <ChatApp /> },
        { path: 'profile', element: <Profile /> },
        {
          path: '/admin/users',
          element: <Users />,
        },
        {
          path: '/admin/teams',
          element: <Teams />,
        },
        {
          path: '/admin/chats',
          element: <Chats />,
        },
        {
          path: '/admin/rbac/roles',
          element: <RbacRoles />,
        },
        {
          path: '/admin/rbac/permissions',
          element: <RbacPermissions />,
        },
        {
          path: '/admin/rbac/modify-mapping',
          element: <ModifyMapping />,
        },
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
