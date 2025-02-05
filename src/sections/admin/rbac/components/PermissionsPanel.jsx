/* eslint-disable react/prop-types */
import React from 'react';

import { Clear, Search } from '@mui/icons-material';
import {
  Box,
  Chip,
  Badge,
  useTheme,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
} from '@mui/material';

const PermissionsPanel = ({
  title,
  permissions,
  searchValue,
  onSearchChange,
  onPermissionClick,
  isSource = false,
  icon,
}) => {
  const theme = useTheme();

  return (
    <Box sx={{ flex: 1 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mb: 2,
        }}
      >
        {icon}
        <Badge
          badgeContent={permissions.length}
          color="primary"
          sx={{
            '& .MuiBadge-badge': {
              borderRadius: 3,
              minWidth: 24,
              height: 24,
              fontSize: 12,
            },
          }}
        >
          <Typography variant="h6">{title}</Typography>
        </Badge>
      </Box>

      <TextField
        fullWidth
        size="medium"
        placeholder={`Search ${title.toLowerCase()}...`}
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search color="action" />
            </InputAdornment>
          ),
          endAdornment: searchValue && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => onSearchChange('')} edge="end">
                <Clear fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{
          mb: 3,
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
          },
        }}
      />

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1,
          maxHeight: 'calc(100vh - 450px)',
          overflowY: 'auto',
          p: 1,
        }}
      >
        {permissions?.map((permission) => (
          <Chip
            key={permission.id}
            label={permission.name}
            onClick={() => onPermissionClick(permission)}
            onDelete={!isSource ? () => onPermissionClick(permission) : undefined}
            color="primary"
            variant={isSource ? 'outlined' : 'filled'}
            sx={{
              borderRadius: 2,
              '&:hover': {
                backgroundColor: isSource
                  ? theme.palette.primary.lighter
                  : theme.palette.primary.dark,
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default PermissionsPanel;
