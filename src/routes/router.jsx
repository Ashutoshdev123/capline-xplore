/* eslint-disable perfectionist/sort-imports */
/* eslint-disable import/no-cycle */
import { lazy } from 'react';
import { useSelector } from 'react-redux';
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
import {
  SAT_ACCESS_EMAIL,
  EV_ACCESS_EMAILS,
  HMO_ACCESS_EMAILS,
  BETA_ACCESS_EMAILS,
  LOOKUP_ACCESS_EMAILS,
  CREDENTIALING_CLIENTS_EMAILS,
} from 'src/constants';
import TeamPermissionsMapping from 'src/pages/admin/team-permissions-mapping';
import Aliases from 'src/pages/admin/alias';
import UserAliasMapping from 'src/pages/admin/user-alias-mapping';
import AliasPermissionsMapping from 'src/pages/admin/alias-permissions-mapping';
import SupportView from 'src/pages/support/support';

export const HmoPcs = lazy(() => import('src/pages/admin/hmo-pcs'));
export const HmoInsurance = lazy(() => import('src/pages/admin/hmo-insurance'));
export const EvDashboard = lazy(() => import('src/pages/ev'));
export const Insurance = lazy(() => import('src/pages/admin/insurance'));
export const ServiceCodes = lazy(() => import('src/pages/admin/service-codes'));
export const Plan = lazy(() => import('src/pages/admin/plan'));
export const Credentialing = lazy(() => import('src/pages/credentialing'));
export const LoginPage = lazy(() => import('src/pages/login'));
export const PatientSearch = lazy(() => import('src/pages/app'));
export const ChatApp = lazy(() => import('src/pages/chat'));
export const HmoForm = lazy(() => import('src/pages/hmo-form/hmo-form'));
export const HmoFormSearchPage = lazy(() => import('src/pages/hmo-form/hmo-form-search'));
export const HmoFormRuleEngine = lazy(() => import('src/pages/hmo-form/hmo-form-rule-engine'));
export const ServiceCodesHmo = lazy(() => import('src/pages/admin/hmo-service-codes'));
export const ScheduleAppointmentTracker = lazy(
  () => import('src/pages/schedule-appointment/schedule-appointment')
);
export const ScheduleAppointmentProduction = lazy(
  () => import('src/pages/schedule-appointment/sat-production')
);
export const GTCallFlow = lazy(() => import('src/pages/pit-guided-tool/pit-gt-call-flow'));
export const GTAdmin = lazy(() => import('src/pages/pit-guided-tool/pit-gt-admin'));

export const Page404 = lazy(() => import('src/pages/page-not-found'));

// ----------------------------------------------------------------------

const protectedRoutes = [
  { path: '/analytics', element: <AnalyticsView /> },
  { path: '/support', element: <SupportView /> },
  { path: '/patient-search', element: <PatientSearch /> },
  { path: '/capline-gpt', element: <ChatApp /> },
  { path: '/profile', element: <Profile /> },
  {
    path: '/credentialing',
    element: <Credentialing />,
  },
  {
    path: '/ev',
    element: <EvDashboard />,
  },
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
    path: '/admin/rbac/aliases',
    element: <Aliases />,
  },
  {
    path: '/admin/rbac/modify-mapping',
    element: <ModifyMapping />,
  },
  {
    path: '/admin/rbac/user-alias-mapping',
    element: <UserAliasMapping />,
  },
  {
    path: '/admin/rbac/alias-permissions-mapping',
    element: <AliasPermissionsMapping />,
  },
  {
    path: '/admin/rbac/modify-mapping-teams',
    element: <TeamPermissionsMapping />,
  },
  {
    path: '/lookup/medicaid-and-medicare/plan',
    element: <Plan />,
  },
  {
    path: '/lookup/medicaid-and-medicare/insurance',
    element: <Insurance />,
  },
  {
    path: '/lookup/medicaid-and-medicare/service-codes',
    element: <ServiceCodes />,
  },
  {
    path: '/lookup/hmo/insurance',
    element: <HmoInsurance />,
  },
  {
    path: '/lookup/hmo/pcs',
    element: <HmoPcs />,
  },
  {
    path: '/lookup/hmo/service-code-hmo',
    element: <ServiceCodesHmo />,
  },
  { path: 'hmo/hmo-form', element: <HmoForm /> },
  { path: 'hmo/hmo-search', element: <HmoFormSearchPage /> },
  { path: 'hmo/rule-engine', element: <HmoFormRuleEngine /> },
  { path: 'schedule-appointment/tracker', element: <ScheduleAppointmentTracker /> },
  { path: 'schedule-appointment/production', element: <ScheduleAppointmentProduction /> },
  { path: '/pit-gt/admin-panel', element: <GTAdmin /> },
  { path: '/pit-gt/call-flow', element: <GTCallFlow /> },
];

export default function Router() {
  const { userDetails } = useSelector((reducers) => reducers.authReducer);

  const doesHaveBetaAccess = userDetails?.email
    ? BETA_ACCESS_EMAILS.includes(userDetails?.email)
    : true;

  const doesHaveCredentialingAccess = userDetails?.email
    ? CREDENTIALING_CLIENTS_EMAILS.includes(userDetails?.email)
    : true;

  const doesHaveHmoAccess = userDetails?.email
    ? HMO_ACCESS_EMAILS.includes(userDetails?.email)
    : true;

  const doesHavelookupAccess = userDetails?.email
    ? LOOKUP_ACCESS_EMAILS.includes(userDetails?.email)
    : true;

  const doesHaveSATAccess = userDetails?.email
    ? SAT_ACCESS_EMAIL.includes(userDetails?.email)
    : true;

  const doesHaveEvAccess = userDetails?.email
    ? EV_ACCESS_EMAILS.includes(userDetails?.email)
    : true;

  const filteredRoutes = protectedRoutes.filter((route) => {
    if (route.path === '/credentialing' && !doesHaveCredentialingAccess) return false;
    if (route.path.startsWith('/admin') && !doesHaveBetaAccess) return false;
    if (route.path.startsWith('hmo') && !doesHaveHmoAccess) return false;
    if (route.path.startsWith('/lookup') && !doesHavelookupAccess) return false;
    if (route.path.startsWith('/schedule') && !doesHaveSATAccess) return false;
    if (route.path.startsWith('/ev') && !doesHaveEvAccess) return false;
    return true;
  });

  const routes = useRoutes([
    {
      element: (
        <DashboardLayout>
          <Outlet />
        </DashboardLayout>
      ),
      children: filteredRoutes,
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
