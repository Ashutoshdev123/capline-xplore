import React from 'react';
import PropTypes from 'prop-types';

import {
  Dialog,
  Button,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

export const UnsavedChangesDialog = ({ open, onClose, onContinue }) => (
  <Dialog open={open} onClose={onClose}>
    <DialogTitle>Unsaved Changes</DialogTitle>
    <DialogContent>
      <Typography>
        You have unsaved changes. Are you sure you want to switch alias? Your changes will be lost.
      </Typography>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Cancel</Button>
      <Button onClick={onContinue} color="primary" variant="contained">
        Continue
      </Button>
    </DialogActions>
  </Dialog>
);

UnsavedChangesDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onContinue: PropTypes.func.isRequired,
};
