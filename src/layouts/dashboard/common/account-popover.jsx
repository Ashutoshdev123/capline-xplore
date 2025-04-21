/* eslint-disable unused-imports/no-unused-imports */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Popover from '@mui/material/Popover';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { alpha, styled } from '@mui/material/styles';

import { account } from 'src/_mock/account';
import { useThemeContext } from 'src/theme';

import Iconify from 'src/components/iconify';

import { AUTH_ACTIONS } from '../../../redux/auth/actions';

// ----------------------------------------------------------------------

const MENU_OPTIONS = [
  {
    label: 'Home',
    icon: 'eva:home-fill',
    route: '/home',
  },
  {
    label: 'Profile',
    icon: 'eva:person-fill',
    route: '/profile',
  },
  {
    label: 'Settings',
    icon: 'eva:settings-2-fill',
    route: '/settings',
  },
];

const StyledLink = styled(Link)({
  textDecoration: 'none',
  color: 'inherit',
  '&:hover': {
    textDecoration: 'none',
  },
});

// ----------------------------------------------------------------------

export default function AccountPopover() {
  const [open, setOpen] = useState(null);
  const dispatch = useDispatch();
  const { mode, toggleTheme } = useThemeContext();

  const handleOpen = (event) => {
    setOpen(event.currentTarget);
  };

  const handleClose = () => {
    setOpen(null);
  };

  const handleLogout = () => {
    dispatch({
      type: AUTH_ACTIONS.LOGOUT,
      payload: {},
    });
  };

  const { userDetails } = useSelector((reducers) => reducers.authReducer);

  return (
    <>
      <IconButton
        onClick={handleOpen}
        sx={{
          width: 44,
          height: 44,
          background: (theme) => alpha(theme.palette.grey[500], 0.08),
          ...(open && {
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
          }),
        }}
      >
        <Avatar
          src={userDetails?.profilePicture || account.photoURL}
          alt={account.displayName}
          sx={{
            width: 40,
            height: 40,
            border: (theme) => `solid 2px ${theme.palette.background.default}`,
          }}
        >
          {account.displayName.charAt(0).toUpperCase()}
        </Avatar>
      </IconButton>

      <Popover
        open={!!open}
        anchorEl={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            p: 0,
            mt: 1,
            ml: 0.75,
            width: 200,
          },
        }}
      >
        <Box sx={{ my: 1.5, px: 2 }}>
          <Typography variant="subtitle2" noWrap>
            {/* {account.displayName} */}
            {userDetails?.name}
          </Typography>
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        {MENU_OPTIONS.map((option) => (
          <StyledLink to={option?.route} key={option.route}>
            <MenuItem key={option.label} onClick={handleClose}>
              <Iconify icon={option.icon} sx={{ mr: 2, width: 24, height: 24 }} />
              {option.label}
            </MenuItem>
          </StyledLink>
        ))}

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem onClick={toggleTheme} sx={{ py: 1 }}>
          <Iconify
            icon={mode === 'light' ? 'eva:moon-fill' : 'eva:sun-fill'}
            sx={{ mr: 2, width: 24, height: 24 }}
          />
          {mode === 'light' ? 'Dark Mode' : 'Light Mode'}
        </MenuItem>

        <Divider sx={{ borderStyle: 'dashed', m: 0 }} />

        <MenuItem
          disableRipple
          disableTouchRipple
          onClick={handleLogout}
          sx={{ typography: 'body2', color: 'error.main', py: 1.5 }}
        >
          <Iconify icon="eva:log-out-fill" sx={{ mr: 2, width: 24, height: 24 }} />
          Logout
        </MenuItem>
      </Popover>
    </>
  );
}
