/* eslint-disable no-unused-vars */
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import Popover from '@mui/material/Popover';
import { alpha } from '@mui/material/styles';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import ListItemButton from '@mui/material/ListItemButton';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import {
  SAT_ACCESS_EMAIL,
  EV_ACCESS_EMAILS,
  HMO_ACCESS_EMAILS,
  BETA_ACCESS_EMAILS,
  LOOKUP_ACCESS_EMAILS,
  CREDENTIALING_CLIENTS_EMAILS,
} from 'src/constants';

import Logo from 'src/components/logo';
import Scrollbar from 'src/components/scrollbar';

import { NAV } from './config-layout';
import navConfig from './config-navigation';

export default function Nav({ openNav, onCloseNav }) {
  const pathname = usePathname();
  const upLg = useResponsive('up', 'lg');

  const { userDetails } = useSelector((reducers) => reducers.authReducer);

  useEffect(() => {
    if (openNav) {
      onCloseNav();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const doesHaveBetaAccess = BETA_ACCESS_EMAILS.includes(userDetails?.email);
  const doesHaveCredentialingAccess = CREDENTIALING_CLIENTS_EMAILS.includes(userDetails?.email);
  const doesHaveHmoAccess = HMO_ACCESS_EMAILS.includes(userDetails?.email);
  const doesHaveLookupAccess = LOOKUP_ACCESS_EMAILS.includes(userDetails?.email);
  const doesHaveSATAccess = SAT_ACCESS_EMAIL.includes(userDetails?.email);
  const doesHaveEvAccess = EV_ACCESS_EMAILS.includes(userDetails?.email);

  const routes = navConfig.filter((route) => {
    if (route.path === '/credentialing' && !doesHaveCredentialingAccess) return false;
    if (route.path.startsWith('/admin') && !doesHaveBetaAccess) return false;
    if (route.path.startsWith('/hmo') && !doesHaveHmoAccess) return false;
    if (route.path.startsWith('/lookup') && !doesHaveLookupAccess) return false;
    if (route.path.startsWith('/schedule') && !doesHaveSATAccess) return false;
    if (route.path.startsWith('/ev') && !doesHaveEvAccess) return false;

    return true;
  });

  const renderMenu = (
    <Stack component="nav" spacing={0.5} sx={{ px: 2 }}>
      {routes.map((item) => (
        <NavItem key={item.title} item={item} />
      ))}
    </Stack>
  );

  const renderContent = (
    <Scrollbar
      sx={{
        height: 1,
        '& .simplebar-content': {
          height: 1,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Logo disabledLink sx={{ mt: 3, ml: 4, mb: 2 }} />
      {renderMenu}
      <Box sx={{ flexGrow: 1 }} />
    </Scrollbar>
  );

  return (
    <Box
      sx={{
        flexShrink: { lg: 0 },
        width: { lg: NAV.WIDTH },
        zIndex: 50,
        background: (theme) => theme.palette.background.paper,
      }}
    >
      {upLg ? (
        <Box
          sx={{
            height: 1,
            position: 'fixed',
            width: NAV.WIDTH,
            borderRight: (theme) => `dashed 1px ${theme.palette.divider}`,
          }}
        >
          {renderContent}
        </Box>
      ) : (
        <Drawer
          open={openNav}
          onClose={onCloseNav}
          PaperProps={{
            sx: {
              width: NAV.WIDTH,
              background: (theme) => theme.palette.background.paper,
            },
          }}
        >
          {renderContent}
        </Drawer>
      )}
    </Box>
  );
}

Nav.propTypes = {
  openNav: PropTypes.bool,
  onCloseNav: PropTypes.func,
};

function NavItem({ item }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [showAfterDelay, setShowAfterDelay] = useState(false);
  const timerRef = useRef(null);

  const isActive =
    pathname === item.path ||
    (item.children && item.children.some((child) => pathname.startsWith(child.path)));

  // Check if this is a parent item with children
  const hasChildren = item.children && item.children.length > 0;

  const isPcsItem = item.path === '/lookup/hmo/pcs';

  const handlePopoverOpen = (event) => {
    if (isPcsItem) {
      clearTimeout(timerRef.current);
      setAnchorEl(event.currentTarget);
      timerRef.current = setTimeout(() => {
        setAnchorEl(null);
      }, 5000);
    }
  };

  const handlePopoverClose = () => {
    if (isPcsItem) {
      clearTimeout(timerRef.current);
      setAnchorEl(null);
    }
  };
  const popoverOpen = Boolean(anchorEl);

  useEffect(() => () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }, []);

  const handleClick = () => {
    if (hasChildren) {
      setOpen(!open);
    }
  };

  const commonSx = {
    minHeight: 44,
    borderRadius: 0.75,
    typography: 'body2',
    color: 'text.secondary',
    textTransform: 'capitalize',
    fontWeight: 'fontWeightMedium',
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',

    ...(isActive && {
      color: 'primary.main',
      fontWeight: 'fontWeightSemiBold',
      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
      '&:hover': {
        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.16),
      },
    }),
  };

  return (
    <>
      <ListItemButton
        component={hasChildren ? 'div' : RouterLink}
        href={hasChildren ? undefined : item.path}
        onClick={handleClick}
        onMouseEnter={handlePopoverOpen}
        onMouseLeave={handlePopoverClose}
        aria-owns={isPcsItem && popoverOpen ? 'pcs-mouse-over-popover' : undefined}
        aria-haspopup={isPcsItem ? "true" : undefined}
        sx={commonSx}
      >
        <Box component="div" sx={{ width: 24, height: 24, mr: 2 }}>
          {item.icon}
        </Box>

        <Box component="div" sx={{ flexGrow: 1 }}>
          {item.title}
        </Box>

        {hasChildren && (
          <Box component="div" sx={{ ml: 1 }}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </Box>
        )}
      </ListItemButton>

      {isPcsItem && (
        <Popover
          id="pcs-mouse-over-popover"
          sx={{ pointerEvents: 'none' }}
          open={popoverOpen}
          anchorEl={anchorEl}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'center',
          }}
          transformOrigin={{
            vertical: 'center',
            horizontal: 'center',
          }}
          onClose={handlePopoverClose}
          disableRestoreFocus
        >
          <Typography sx={{ p: 0.5, pl: 1, pr: 1, fontSize: 13 }}>Patient Charge Schedule </Typography>
        </Popover>
      )}

      {hasChildren && (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <Stack spacing={0.5} sx={{ pl: 3 }}>
            {item.children.map((child) => (
              <NavItem key={child.title} item={child} />
            ))}
          </Stack>
        </Collapse>
      )}
    </>
  );
}

NavItem.propTypes = {
  item: PropTypes.object,
};
