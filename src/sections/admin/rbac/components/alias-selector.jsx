/* eslint-disable react/prop-types */
import React from 'react';

import { AdminPanelSettings } from '@mui/icons-material';
import { Box, TextField, Autocomplete, InputAdornment } from '@mui/material';

const AliasSelector = ({ selectedAlias, aliases, onAliasChange }) => (
  <Box sx={{ width: 500, mb: 4, mx: 'auto' }}>
    <Autocomplete
      value={aliases.find((alias) => alias.id === selectedAlias) || null}
      onChange={(event, newValue) => onAliasChange({ target: { value: newValue?.id || '' } })}
      options={aliases}
      getOptionLabel={(option) => option.name}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Select Alias"
          size="medium"
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <>
                <InputAdornment position="start">
                  <AdminPanelSettings color="primary" />
                </InputAdornment>
                {params.InputProps.startAdornment}
              </>
            ),
          }}
        />
      )}
    />
  </Box>
);

export default AliasSelector;
