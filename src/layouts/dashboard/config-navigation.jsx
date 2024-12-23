import InsightsIcon from '@mui/icons-material/Insights';
import ForkRightIcon from '@mui/icons-material/ForkRight';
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
            icon: icon('role'),
          },
          {
            title: 'Permissions',
            path: '/admin/rbac/permissions',
            icon: icon('users'),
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
