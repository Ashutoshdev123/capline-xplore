/* eslint-disable react/prop-types */
import React, { useState } from 'react';

import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Box, Tooltip, Typography, IconButton } from '@mui/material';

const InfoItem = ({ label, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, alignItems: 'center' }}>
      <Typography variant="body2" color="text.secondary" sx={{ mr: 1, flexBasis: '40%' }}>
        {label}:
      </Typography>
      <Typography
        variant="body2"
        sx={{ fontWeight: 'medium', flexBasis: '50%', wordBreak: 'break-word' }}
      >
        {value || '-'}
      </Typography>
      <Tooltip title={copied ? 'Copied!' : 'Copy'} placement="top">
        <IconButton
          onClick={handleCopy}
          size="small"
          sx={{
            flexBasis: '10%',
            transition: 'all 0.2s ease-in-out',
            color: copied ? 'success.main' : 'inherit',
            '& svg': {
              transform: copied ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 0.2s ease-in-out',
            },
          }}
        >
          {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default InfoItem;
