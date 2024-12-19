/* eslint-disable perfectionist/sort-imports */
/* eslint-disable react/prop-types */
import React from 'react';
import { Box, Badge, Tooltip, TextField, Typography, IconButton } from '@mui/material';
import { Clear, Search } from '@mui/icons-material';
import { SearchWrapper, PermissionChip, PermissionsContainer } from '../styles';

const PermissionsPanel = ({
  title,
  permissions,
  searchValue,
  onSearchChange,
  onPermissionClick,
  isSource = false, // true for available permissions, false for role permissions
}) => (
  <PermissionsContainer elevation={3} sx={{ height: '100%' }}>
    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Badge badgeContent={permissions.length} color="primary">
        {title}
      </Badge>
    </Typography>

    <SearchWrapper>
      <TextField
        fullWidth
        size="small"
        placeholder={`Search ${title.toLowerCase()}...`}
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
        }}
      />
      <Tooltip title="Clear Search">
        <IconButton size="small" onClick={() => onSearchChange('')} disabled={!searchValue}>
          <Clear />
        </IconButton>
      </Tooltip>
    </SearchWrapper>

    <Box>
      {permissions?.map((permission) => (
        <PermissionChip
          key={permission.id}
          label={permission.name}
          onClick={() => onPermissionClick(permission)}
          color="primary"
          variant={isSource ? 'outlined' : 'filled'}
          onDelete={!isSource ? () => onPermissionClick(permission) : undefined}
        />
      ))}
    </Box>
  </PermissionsContainer>
);

export default PermissionsPanel;
