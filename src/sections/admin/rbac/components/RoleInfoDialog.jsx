/* eslint-disable react/prop-types */
import React from 'react';

import {
  Dialog,
  Button,
  Divider,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

export const RoleInfoDialog = ({ open, onClose, roleData }) => {
  if (!roleData) return null;

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Role Details</DialogTitle>
      <DialogContent>
        <Typography variant="h6">{roleData.name}</Typography>
        <Typography color="textSecondary" gutterBottom>
          Alias: {roleData.alias}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Typography variant="body2" color="textSecondary">
          Created: {new Date(roleData.createdAt).toLocaleDateString()}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Last Updated: {new Date(roleData.updatedAt).toLocaleDateString()}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

// components/dialogs/UnsavedChangesDialog.jsx
export const UnsavedChangesDialog = ({ open, onClose, onContinue }) => (
  <Dialog open={open}>
    <DialogTitle>Unsaved Changes</DialogTitle>
    <DialogContent>You have unsaved changes. Do you want to continue without saving?</DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Cancel</Button>
      <Button onClick={onContinue} color="primary">
        Continue Without Saving
      </Button>
    </DialogActions>
  </Dialog>
);
