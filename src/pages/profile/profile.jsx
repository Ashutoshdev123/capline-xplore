import React, { useState } from 'react';
import { useSelector } from 'react-redux';

import {
  LockReset,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Groups as TeamIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import {
  Box,
  Card,
  alpha,
  Avatar,
  styled,
  Button,
  TextField,
  Typography,
  InputLabel,
  CardContent,
} from '@mui/material';

import ResetPassword from './reset-password';

// Styled components
const StyledCard = styled(Card)(({ theme }) => ({
  width: '90%',
  margin: '2rem auto',
  padding: theme.spacing(4),
  borderRadius: theme.spacing(3),
  background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
  backdropFilter: 'blur(10px)',
  boxShadow: `0 8px 32px 0 ${alpha(theme.palette.primary.main, 0.1)}`,
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: `0 12px 48px 0 ${alpha(theme.palette.primary.main, 0.12)}`,
  },
}));

const FormField = styled(TextField)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(1.5),
    backgroundColor: alpha(theme.palette.background.paper, 0.6),
    '& fieldset': {
      borderColor: alpha(theme.palette.primary.main, 0.1),
    },
  },
  '& .MuiInputLabel-root': {
    color: theme.palette.text.secondary,
  },
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: theme.palette.text.primary,
    fontSize: '1rem',
    cursor: 'default',
  },
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: 150,
  height: 150,
  border: `4px solid ${theme.palette.background.paper}`,
  boxShadow: `0 8px 24px 0 ${alpha(theme.palette.primary.main, 0.15)}`,
}));

const TeamInfoBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  backgroundColor: alpha(theme.palette.primary.main, 0.03),
  border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
    transform: 'translateY(-2px)',
  },
}));
const GridContainer = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
  },
}));

const StatusBadge = styled(Box)(({ theme, status }) => ({
  width: '50%',
  padding: '6px 16px',
  marginLeft: '0',
  borderRadius: '16px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.875rem',
  fontWeight: 500,
  textTransform: 'capitalize',
  ...(status === 'active' && {
    color: '#00B69B',
    backgroundColor: alpha('#00B69B', 0.1),
  }),
  ...(status === 'inactive' && {
    color: '#FF4842',
    backgroundColor: alpha('#FF4842', 0.1),
  }),
}));

const ProfileCard = () => {
  const [openModal, setOpenModal] = useState(false);
  const { userDetails: user } = useSelector((reducers) => reducers.authReducer);
  const userData = {
    name: 'Ubaish Malik',
    email: 'ubaishmalik@caplineservice.com',
    phone: '+91 2254776881',
    status: 'active',
    teamName: 'Software Development',
    teamBio:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi eos blanditiis molestiae eum quia? Dignissimos quo quidem eius .',
  };

  return (
    <StyledCard elevation={0}>
      <CardContent>
        <Box
          sx={{
            display: 'grid',
            gap: 4,
            gridTemplateColumns: { xs: '1fr', md: '250px 1fr' },
          }}
        >
          {/* Left Column - Keep your existing Avatar & Team Info code... */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
            }}
          >
            <StyledAvatar src={user?.profilePicture} alt="Profile Picture" />
            <TeamInfoBox>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TeamIcon sx={{ color: 'primary.main', mr: 1 }} />
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    textWrap: 'nowrap',
                    background: (theme) =>
                      `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {userData.teamName}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  lineHeight: 1.6,
                  fontStyle: 'italic',
                  textAlign: 'center',
                }}
              >
                {userData.teamBio}
              </Typography>
            </TeamInfoBox>
          </Box>

          {/* Right Column - Updated Personal Info with Grid */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <PersonIcon />
              Personal Information
            </Typography>

            {/* Grid Container for form fields */}
            <GridContainer>
              {/* First Row */}
              <FormField
                fullWidth
                label="Full Name"
                value={user?.name || ''}
                disabled
                InputProps={{
                  startAdornment: <PersonIcon sx={{ mr: 1, color: 'action.active' }} />,
                }}
              />

              <FormField
                fullWidth
                label="Email Address"
                value={user?.email || ''}
                disabled
                InputProps={{
                  startAdornment: <EmailIcon sx={{ mr: 1, color: 'action.active' }} />,
                }}
              />

              {/* Second Row */}
              <FormField
                fullWidth
                label="Mobile Number"
                value={user?.phone || 'Not Available'}
                disabled
                InputProps={{
                  startAdornment: <PhoneIcon sx={{ mr: 1, color: 'action.active' }} />,
                }}
              />

              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <InputLabel
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.8rem',
                  }}
                >
                  Status
                </InputLabel>
                <StatusBadge status={userData.status}>{userData.status}</StatusBadge>
              </Box>
            </GridContainer>

            {/* Reset Password Button */}
            <Box>
              <Button
                variant="contained"
                color="primary"
                startIcon={<LockReset />}
                onClick={() => setOpenModal(true)}
                sx={{
                  borderRadius: 2,
                  boxShadow: (theme) => `0 4px 14px 0 ${alpha(theme.palette.primary.main, 0.25)}`,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: (theme) => `0 6px 20px 0 ${alpha(theme.palette.primary.main, 0.35)}`,
                  },
                }}
              >
                Reset Password
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
      <ResetPassword isOpen={openModal} onClose={() => setOpenModal(false)} />
    </StyledCard>
  );
};

export default ProfileCard;
