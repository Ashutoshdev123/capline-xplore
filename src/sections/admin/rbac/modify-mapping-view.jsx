/* eslint-disable arrow-body-style */
import React from 'react';

import { Card } from '@mui/material';

import RolePermissionsManager from './components/roles-permission-manager';

const ModifyMappingView = () => {
  return (
    <Card>
      <RolePermissionsManager />
    </Card>
  );
};

export default ModifyMappingView;
