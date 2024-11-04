/* eslint-disable consistent-return */
/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';

import { Box, Typography } from '@mui/material';

export default function TypingEffect({ text, speed = 3, onComplete }) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (currentIndex < text.length && isTyping) {
      const timer = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    }
    if (currentIndex >= text.length) {
      setIsTyping(false);
      if (onComplete) onComplete();
    }
  }, [currentIndex, text, speed, isTyping, onComplete]);

  // Reset component when text changes
  useEffect(() => {
    setDisplayText('');
    setCurrentIndex(0);
    setIsTyping(true);
  }, [text]);

  return (
    <Box
      sx={{
        fontFamily: 'monospace',
        position: 'relative',
        minHeight: '24px',
      }}
    >
      <Typography
        component="div"
        dangerouslySetInnerHTML={{
          __html: isTyping ? `${displayText}<span class="typing-cursor">|</span>` : displayText,
        }}
        sx={{
          '& .typing-cursor': {
            display: 'inline-block',
            width: '1px',
            backgroundColor: 'black',
            animation: 'blink 1s steps(1) infinite',
            marginLeft: '2px',
          },
          '@keyframes blink': {
            '0%': { opacity: 1 },
            '50%': { opacity: 0 },
            '100%': { opacity: 1 },
          },
        }}
      />
    </Box>
  );
}
