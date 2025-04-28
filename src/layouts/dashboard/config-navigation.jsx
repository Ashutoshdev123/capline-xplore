import ChatIcon from '@mui/icons-material/Chat';
import RolesIcon from '@mui/icons-material/Cable';
import PlanIcon from '@mui/icons-material/MyLocation';
import HmoIcon from '@mui/icons-material/HMobiledata';
import TeamsIcon from '@mui/icons-material/Diversity1';
import InsightsIcon from '@mui/icons-material/Insights';
import MedicateIcon from '@mui/icons-material/Vaccines';
import AliasIcon from '@mui/icons-material/Attribution';
import GridViewIcon from '@mui/icons-material/GridView';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InsuranceIcon from '@mui/icons-material/Newspaper';
import TableViewIcon from '@mui/icons-material/TableView';
import PermissionsIcon from '@mui/icons-material/Checklist';
import CredentialingIcon from '@mui/icons-material/Contacts';
import HmoPcsIcon from '@mui/icons-material/DisplaySettings';
import HmoInsuranceIcon from '@mui/icons-material/ReceiptLong';
import RuleOutlinedIcon from '@mui/icons-material/RuleOutlined';
import EditCalendarIcon from '@mui/icons-material/EditCalendar';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import ServiceCodeIcon from '@mui/icons-material/SettingsSuggest';
import DatasetTwoToneIcon from '@mui/icons-material/DatasetTwoTone';
import LiveHelpTwoToneIcon from '@mui/icons-material/LiveHelpTwoTone';
import SummarizeTwoToneIcon from '@mui/icons-material/SummarizeTwoTone';
import PermPhoneMsgTwoToneIcon from '@mui/icons-material/PermPhoneMsgTwoTone';
import ContactPhoneOutlinedIcon from '@mui/icons-material/ContactPhoneOutlined';
import AdminPanelSettingsTwoToneIcon from '@mui/icons-material/AdminPanelSettingsTwoTone';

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
    title: 'EV Dashboard',
    path: '/ev',
    icon: <DashboardIcon />,
  },
  {
    title: 'Lookup Dashboard',
    path: '/lookup',
    icon: <AdminPanelSettingsTwoToneIcon />,
    children: [
      {
        title: 'Medicaid and Medicare',
        path: '/lookup/medicaid-and-medicare',
        icon: <MedicateIcon />,
        children: [
          {
            title: 'Insurance',
            path: '/lookup/medicaid-and-medicare/insurance',
            icon: <InsuranceIcon />,
          },
          {
            title: 'Plan',
            path: '/lookup/medicaid-and-medicare/plan',
            icon: <PlanIcon />,
          },
          {
            title: 'Service Codes',
            path: '/lookup/medicaid-and-medicare/service-codes',
            icon: <ServiceCodeIcon />,
          },
        ],
      },
      {
        title: 'HMO',
        path: '/lookup/hmo',
        icon: <HmoIcon />,
        children: [
          {
            title: 'Insurance',
            path: '/lookup/hmo/insurance',
            icon: <HmoInsuranceIcon />,
          },
          {
            title: 'PCS',
            path: '/lookup/hmo/pcs',
            icon: <HmoPcsIcon />,
          },
          {
            title: 'Service Codes',
            path: '/lookup/hmo/service-code-hmo',
            icon: <ServiceCodeIcon />,
          },
        ],
      },
    ],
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
            title: 'Aliases',
            path: '/admin/rbac/aliases',
            icon: <AliasIcon />,
          },
          {
            title: 'Modify Mappings',
            path: '/admin/rbac/modify-mapping',
            icon: icon('ic_role_permission_mapping'),
          },
          {
            title: 'User Alias Mapping',
            path: '/admin/rbac/user-alias-mapping',
            icon: icon('ic_user_alias_mapping'),
          },
          {
            title: 'Alias Permissions Mapping',
            path: '/admin/rbac/alias-permissions-mapping',
            icon: icon('ic_alias_permissions_mapping'),
          },
          {
            title: 'Team Permissions Mapping',
            path: '/admin/rbac/modify-mapping-teams',
            icon: icon('ic_team_permissions_mapping'),
          },
        ],
      },
    ],
  },
  {
    title: 'HMO IVF',
    path: '/hmo',
    icon: <SummarizeTwoToneIcon />,
    children: [
      {
        title: 'HMO Form',
        path: '/hmo/hmo-form',
        icon: <DatasetTwoToneIcon />,
      },
      {
        title: 'Rule Engine',
        path: '/hmo/rule-engine',
        icon: <RuleOutlinedIcon />,
      },
    ],
  },
  {
    title: 'Schedule Appointment',
    path: '/schedule-appointment',
    icon: <EditCalendarIcon />,
    children: [
      {
        title: 'Tracker',
        path: '/schedule-appointment/tracker',
        icon: <TableViewIcon />,
      },
      {
        title: 'Admin',
        path: '/schedule-appointment/production',
        icon: <GridViewIcon />,
      },
    ],
  },
  {
    title: 'PIT Guided Tool',
    path: '/pit-gt',
    icon: <ContactPhoneOutlinedIcon />,
    children: [
      {
        title: 'Call Flow',
        path: '/pit-gt/call-flow',
        icon: <PermPhoneMsgTwoToneIcon />,
      },
      {
        title: 'Admin Panel',
        path: '/pit-gt/admin-panel',
        icon: <GridViewIcon />,
      },
    ],
  },
  {
    title: 'Need Help',
    path: '/support',
    icon: <LiveHelpTwoToneIcon />,
  },
];

export default navConfig;
