/* eslint-disable react/prop-types */
import React from 'react';

import { InfoOutlined, SecurityOutlined } from '@mui/icons-material';
import {
  Box,
  Select,
  Tooltip,
  MenuItem,
  InputLabel,
  IconButton,
  FormControl,
  CardContent,
} from '@mui/material';

import { StyledCard } from '../styles';

const RoleSelector = ({ selectedRole, roles, onRoleChange, onInfoClick }) => (
  <StyledCard sx={{ width: '20rem' }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <FormControl fullWidth>
          <InputLabel>Select Role</InputLabel>
          <Select
            value={selectedRole}
            label="Select Role"
            onChange={onRoleChange}
            startAdornment={<SecurityOutlined sx={{ mr: 1 }} />}
          >
            {roles.map((role) => (
              <MenuItem key={role.id} value={role.id}>
                {role.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        {selectedRole && (
          <Tooltip title="View Role Details">
            <IconButton onClick={onInfoClick}>
              <InfoOutlined />
            </IconButton>
          </Tooltip>
        )}
      </Box>
    </CardContent>
  </StyledCard>
);

export default RoleSelector;
