import { alpha, styled } from '@mui/material/styles';

import { sunRays, moonGlow, rippleEffect, floatAnimation, sparkleAnimation } from './animations';

export const ThemeTransitionWrapper = styled('div')(({ theme }) => ({
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'fixed',
    top: '50%',
    left: '50%',
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    backgroundColor:
      theme.palette.mode === 'dark'
        ? alpha(theme.palette.primary.light, 0.8)
        : alpha(theme.palette.warning.light, 0.8),
    zIndex: 9999,
    opacity: 0,
    pointerEvents: 'none',
    transform: 'translate(-50%, -50%) scale(0)',
    transition: 'opacity 0.3s ease-in-out',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
  },
  '&.theme-transitioning::before': {
    opacity: 1,
    animation: `${rippleEffect} 1.2s ease-out forwards`,
  },
  '& .theme-icon-container': {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    zIndex: 10000,
    opacity: 0,
    pointerEvents: 'none',
    transition: 'opacity 0.3s ease-in-out',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background:
      theme.palette.mode === 'dark'
        ? `linear-gradient(135deg, ${alpha(theme.palette.primary.dark, 0.8)}, ${alpha(theme.palette.primary.main, 0.8)})`
        : `linear-gradient(135deg, ${alpha(theme.palette.warning.light, 0.8)}, ${alpha(theme.palette.warning.main, 0.8)})`,
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    boxShadow:
      theme.palette.mode === 'dark'
        ? '0 0 20px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 0, 0, 0.3)'
        : '0 0 20px rgba(255, 255, 255, 0.5), 0 0 40px rgba(255, 255, 255, 0.3)',
    animation: `${floatAnimation} 3s ease-in-out infinite`,
  },
  '&.theme-transitioning .theme-icon-container': {
    opacity: 1,
  },
  '& .theme-icon': {
    fontSize: '2.5rem',
    animation:
      theme.palette.mode === 'dark' ? `${moonGlow} 2s infinite` : `${sunRays} 10s linear infinite`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  '& .sparkle': {
    position: 'absolute',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: theme.palette.mode === 'dark' ? '#fff' : '#FFD700',
    opacity: 0,
    zIndex: 10001,
  },
  '& .sparkle-1': {
    top: '30%',
    left: '20%',
    animation: `${sparkleAnimation} 1.5s ease-in-out 0.3s infinite`,
  },
  '& .sparkle-2': {
    top: '20%',
    right: '20%',
    animation: `${sparkleAnimation} 1.5s ease-in-out 0.6s infinite`,
  },
  '& .sparkle-3': {
    bottom: '20%',
    left: '30%',
    animation: `${sparkleAnimation} 1.5s ease-in-out 0.9s infinite`,
  },
  '& .sparkle-4': {
    bottom: '30%',
    right: '30%',
    animation: `${sparkleAnimation} 1.5s ease-in-out 1.2s infinite`,
  },
}));
