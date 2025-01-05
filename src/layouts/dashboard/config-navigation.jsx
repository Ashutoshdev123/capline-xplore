import ChatIcon from '@mui/icons-material/Chat';
import RolesIcon from '@mui/icons-material/Cable';
import TeamsIcon from '@mui/icons-material/Diversity1';
import InsightsIcon from '@mui/icons-material/Insights';
import ForkRightIcon from '@mui/icons-material/ForkRight';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PermissionsIcon from '@mui/icons-material/Checklist';
import CredentialingIcon from '@mui/icons-material/Contacts';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
);

const navConfig = [
  {
    title: 'Analytics',
    path: '/analytics',
    icon: <InsightsIcon />,
  },
  {
    title: 'Patient Search',
    path: '/patient-search',
    icon: <LocalHospitalIcon />,
  },
  {
    title: 'Capline GPT',
    path: '/capline-gpt',
    icon: icon('ic_user'),
  },
  {
    title: 'Credentialing',
    path: '/credentialing',
    icon: <CredentialingIcon />,
  },
  {
    title: 'Ev Dashboard',
    path: '/ev',
    icon: <DashboardIcon />,
  },
  {
    title: 'Admin Dashboard',
    path: '/admin',
    icon: icon('ic_analytics'),
    children: [
      {
        title: 'Users',
        path: '/admin/users',
        icon: icon('users'),
      },
      {
        title: 'Teams',
        path: '/admin/teams',
        icon: <TeamsIcon />,
      },
      {
        title: 'Chats',
        path: '/admin/chats',
        icon: <ChatIcon />,
      },
      {
        title: 'Teams',
        path: '/admin/teams',
        icon: icon('users'),
      },
      {
        title: 'Rbac',
        path: '/admin/rbac',
        icon: icon('role'),
        children: [
          {
            title: 'Roles',
            path: '/admin/rbac/roles',
            icon: <RolesIcon />,
          },
          {
            title: 'Permissions',
            path: '/admin/rbac/permissions',
            icon: <PermissionsIcon />,
          },
          {
            title: 'Modify Mappings',
            path: 'admin/rbac/modify-mapping',
            icon: <ForkRightIcon />,
          },
        ],
      },
    ],
  },
];

export default navConfig;
