/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';

import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const AnimatedTypography = styled(Typography)`
  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  opacity: 0;
  animation: fadeInDown 1s ease-out forwards;
`;

const AnimatedGreeting = ({ displayName }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (displayName) {
      setIsVisible(true);
    }
  }, [displayName]);

  if (!isVisible || !displayName) return null;

  return (
    <AnimatedTypography
      variant="h3"
      sx={{ fontFamily: 'Tinos', fontWeight: 500, mb: 5, color: '#454F5B' }}
    >
      {displayName}
    </AnimatedTypography>
  );
};

export default AnimatedGreeting;
