// src/sections/admin/rbac/components/RoleSelector.jsx
import React from 'react';
import PropTypes from 'prop-types';

import { Shield } from '@mui/icons-material';
import { Box, Select, MenuItem, FormControl } from '@mui/material';

const RoleSelector = ({ selectedRole, roles, onRoleChange, disabled }) => (
  <FormControl sx={{ width: '20rem' }}>
    <Select
      id="role-select"
      value={selectedRole}
      onChange={onRoleChange}
      disabled={disabled}
      displayEmpty
      renderValue={(selected) => {
        if (!selected) {
          return (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <Shield fontSize="small" />
              Select Role
            </Box>
          );
        }
        const role = roles.find((r) => r.id === selected);
        return (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Shield fontSize="small" />
            {role ? role.name : 'Select Role'}
          </Box>
        );
      }}
      sx={{
        '& .MuiSelect-select': {
          pl: 2,
          py: 1.5,
        },
      }}
    >
      {roles.map((role) => (
        <MenuItem key={role.id} value={role.id}>
          {role.name}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
);

RoleSelector.propTypes = {
  selectedRole: PropTypes.string,
  roles: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
    })
  ),
  onRoleChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

RoleSelector.defaultProps = {
  selectedRole: '',
  roles: [],
  disabled: false,
};

export default RoleSelector;
