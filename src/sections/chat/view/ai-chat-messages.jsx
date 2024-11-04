/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useState } from 'react';

import { Box } from '@mui/material';

import TypingEffect from './typing-effect';

export default function AIChatMessage({ message }) {
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const handleTypingComplete = () => {
    setIsTypingComplete(true);
    // Additional actions after typing is complete
  };

  return (
    <Box
      sx={{
        p: 2,
        backgroundColor: 'grey.100',
        borderRadius: 2,
        mb: 2,
      }}
    >
      <TypingEffect text={message} speed={5} onComplete={handleTypingComplete} />
    </Box>
  );
}
