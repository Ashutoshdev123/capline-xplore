// src/sections/admin/rbac/components/TeamSelector.jsx
import React from 'react';
import PropTypes from 'prop-types';

import { Select, MenuItem, FormControl } from '@mui/material';

const TeamSelector = ({ selectedTeam, teams, onTeamChange, disabled }) => (
  <FormControl sx={{ width: '20rem' }}>
    <Select
      id="team-select"
      value={selectedTeam}
      onChange={onTeamChange}
      disabled={disabled}
      displayEmpty
      renderValue={(selected) => {
        if (!selected) {
          return 'Team';
        }
        const team = teams.find((t) => t.id === selected);
        return team ? team.name : 'Team';
      }}
      sx={{
        '& .MuiSelect-select': {
          pl: 2,
          py: 1.5,
        },
      }}
    >
      {teams.map((team) => (
        <MenuItem key={team.id} value={team.id}>
          {team.name}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
);

TeamSelector.propTypes = {
  selectedTeam: PropTypes.string,
  teams: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
    })
  ),
  onTeamChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

TeamSelector.defaultProps = {
  selectedTeam: '',
  teams: [],
  disabled: false,
};

export default TeamSelector;
