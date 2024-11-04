import React from 'react';

import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

// Define the keyframes and styles for the loading bars
const LoadingBar = styled(Box)(({ theme }) => ({
  height: '1.25rem',
  transformOrigin: 'left',
  animation: 'expanding 0.4s 0.7s forwards linear, moving 1s 1s infinite forwards linear',
  borderRadius: '0.125rem',
  backgroundImage: 'linear-gradient(to right, #eff6ff 30%, #2563eb60 60%, #eff6ff)',
  backgroundSize: '200% auto',
  opacity: 0,
  animationDelay: '100ms',
  '@keyframes expanding': {
    '0%': {
      transform: 'scaleX(0)',
      opacity: 0,
    },
    '100%': {
      transform: 'scaleX(1)',
      opacity: 1,
    },
  },
  '@keyframes moving': {
    '0%': {
      backgroundPosition: '0 0',
    },
    '100%': {
      backgroundPosition: '-200% 0',
    },
  },
}));

export default function GPTLoadingComponent() {
  return (
    <Box display="flex" flexDirection="row" gap={2} padding={2} className="fade-in-25" sx={{ width: '100%' }}>
      {/* Circular Placeholder */}
      <Box
        width={36}
        height={36}
        borderRadius="50%"
        bgcolor="grey.200"
        className="rounded-full bg-gray-100"
      />

      {/* Loading Bars Container */}
      <Box
        display="flex"
        flexDirection="column"
        gap={2}
        maxWidth="768px"
        width="100%"
        paddingTop={1}
      >
        {/* First Loading Bar */}
        <LoadingBar sx={{ width: '83.33%' }} />

        {/* Second Loading Bar */}
        <LoadingBar
          sx={{
            width: '100%',
            backgroundImage: 'linear-gradient(to right, #2563eb60 30%, #f1f5f9 30%, #2563eb60 60%)',
          }}
        />

        {/* Third Loading Bar */}
        <LoadingBar
          sx={{
            width: '60%',
            backgroundImage: 'linear-gradient(to right, #eff6ff 40%, #2563eb60 70%, #eff6ff)',
          }}
        />
      </Box>
    </Box>
  );
}