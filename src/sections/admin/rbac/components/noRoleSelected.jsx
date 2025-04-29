/* eslint-disable react/no-unescaped-entities */
import React from 'react';

import { Box, Paper, useTheme, Typography } from '@mui/material';
import {
  GroupAdd,
  LockPerson,
  ArrowUpward,
  SecurityOutlined,
  AdminPanelSettings,
} from '@mui/icons-material';

const NoRoleSelected = () => {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 8,
        mt: 4,
        textAlign: 'center',
        background: `linear-gradient(145deg, ${theme.palette.background.paper} 0%)`,
        border: '1px solid',
        borderRadius: 4,
        position: 'relative',
        overflow: 'hidden',
        borderColor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.200',
        boxShadow: theme.palette.mode === 'dark'
          ? '0 4px 20px 0 rgba(255, 255, 255, 0.1), 0 8px 16px 0 rgba(208, 206, 206, 0.05)'
          : 'none',
      }}
    >
      {/* Background decorative elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        {[...Array(6)].map((_, i) => (
          <SecurityOutlined
            key={i}
            sx={{
              position: 'absolute',
              fontSize: 100,
              transform: `rotate(${i * 60}deg)`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </Box>

      {/* Main content */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
        }}
      >
        {/* Icon Group */}
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
          }}
        >
          {/* Central arrow */}
          <ArrowUpward
            sx={{
              color: theme.palette.primary.main,
              fontSize: 28,
              position: 'absolute',
              top: -40,
              animation: 'bounce 2s infinite',
              '@keyframes bounce': {
                '0%, 100%': {
                  transform: 'translateY(0)',
                  opacity: 0.5,
                },
                '50%': {
                  transform: 'translateY(-15px)',
                  opacity: 1,
                },
              },
            }}
          />

          {/* Main icon group */}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              alignItems: 'center',
              background: `linear-gradient(145deg, ${theme.palette.primary.light}20 0%, ${theme.palette.primary.main}10 100%)`,
              p: 3,
              borderRadius: 3,
            }}
          >
            <AdminPanelSettings
              sx={{
                fontSize: 40,
                color: theme.palette.primary.main,
                opacity: 0.7,
              }}
            />
            <LockPerson
              sx={{
                fontSize: 48,
                color: theme.palette.primary.main,
              }}
            />
            <GroupAdd
              sx={{
                fontSize: 40,
                color: theme.palette.primary.main,
                opacity: 0.7,
              }}
            />
          </Box>
        </Box>

        {/* Text Content */}
        <Box sx={{ maxWidth: 450 }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              mb: 2,
              background: `linear-gradient(120deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              backgroundClip: 'text',
              textFillColor: 'transparent',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Select a Role to Manage Permissions
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              lineHeight: 1.8,
              fontSize: '1.1rem',
            }}
          >
            Choose a role from the dropdown menu above to view and modify its permissions. You'll be
            able to assign new permissions or remove existing ones from the selected role.
          </Typography>
        </Box>

        {/* Subtle info text */}
        <Typography
          variant="caption"
          color="text.disabled"
          sx={{
            mt: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <SecurityOutlined sx={{ fontSize: 16 }} />
          Role-Based Access Control System
        </Typography>
      </Box>
    </Paper>
  );
};

export default NoRoleSelected;
