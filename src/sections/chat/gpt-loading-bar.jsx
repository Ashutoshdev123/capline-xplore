/* eslint-disable import/no-duplicates */
import React from 'react';

import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';
import { styled } from '@mui/material/styles';
import SmartToyIcon from '@mui/icons-material/SmartToy';

const Container = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '16px',
  padding: '16px',
  alignItems: 'flex-start',
  maxWidth: '850px',
  width: '100%',
  animation: 'fadeIn 0.3s ease-out',
  '@keyframes fadeIn': {
    from: {
      opacity: 0,
      transform: 'translateY(8px)',
    },
    to: {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
}));

const IconContainer = styled(Box)(({ theme }) => ({
  width: '36px',
  height: '36px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  animation: 'pulseIcon 2s infinite',
  '& svg': {
    fontSize: '20px',
    color: theme.palette.primary.main,
    transition: 'transform 0.3s ease',
  },
  '&:hover svg': {
    transform: 'scale(1.1)',
  },
  '@keyframes pulseIcon': {
    '0%': {
      boxShadow: `0 0 0 0 ${alpha(theme.palette.primary.main, 0.4)}`,
    },
    '70%': {
      boxShadow: `0 0 0 10px ${alpha(theme.palette.primary.main, 0)}`,
    },
    '100%': {
      boxShadow: `0 0 0 0 ${alpha(theme.palette.primary.main, 0)}`,
    },
  },
}));

const LoadingContainer = styled(Box)({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  paddingTop: '8px',
});

const LoadingDots = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '4px',
  height: '8px',
  alignItems: 'center',
  padding: '0 2px',
  '& span': {
    width: '5px',
    height: '5px',
    backgroundColor: theme.palette.primary.main,
    borderRadius: '50%',
    display: 'inline-block',
    animation: 'dotFade 1.4s infinite ease-in-out',
  },
  '& span:nth-of-type(2)': {
    animationDelay: '0.2s',
  },
  '& span:nth-of-type(3)': {
    animationDelay: '0.4s',
  },
  '@keyframes dotFade': {
    '0%, 100%': {
      opacity: 0.3,
      transform: 'scale(0.8)',
    },
    '50%': {
      opacity: 1,
      transform: 'scale(1)',
    },
  },
}));

const LoadingBar = styled(Box)(({ theme }) => ({
  height: '3px',
  backgroundColor: alpha(theme.palette.primary.main, 0.08),
  position: 'relative',
  overflow: 'hidden',
  borderRadius: '4px',
  transition: 'transform 0.3s ease',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '40%',
    height: '100%',
    background: `linear-gradient(90deg, 
      transparent,
      ${alpha(theme.palette.primary.main, 0.6)},
      ${theme.palette.primary.main},
      ${alpha(theme.palette.primary.main, 0.6)},
      transparent
    )`,
    animation: 'shimmer 1.5s infinite ease-in-out',
  },
  '@keyframes shimmer': {
    '0%': {
      transform: 'translateX(-100%)',
    },
    '100%': {
      transform: 'translateX(250%)',
    },
  },
  '&:hover': {
    transform: 'scaleY(1.2)',
  },
}));

const ChatLoadingState = () => (
  <Container>
    <IconContainer>
      <SmartToyIcon />
    </IconContainer>

    <LoadingContainer>
      <LoadingDots>
        <span />
        <span />
        <span />
      </LoadingDots>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          '& > *': {
            transition: 'all 0.3s ease-in-out',
          },
        }}
      >
        <LoadingBar sx={{ width: '65%' }} />
        <LoadingBar sx={{ width: '85%' }} />
        <LoadingBar sx={{ width: '45%' }} />
      </Box>
    </LoadingContainer>
  </Container>
);

export default ChatLoadingState;
