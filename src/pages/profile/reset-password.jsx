import styled from '@emotion/styled';
import React, { useState } from 'react';

import { LockReset, Visibility, VisibilityOff } from '@mui/icons-material';
import {
  Box,
  alpha,
  Modal,
  Button,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
} from '@mui/material';

const ModalContent = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '100%',
  maxWidth: 400,
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.spacing(2),
  boxShadow: `0 8px 32px 0 ${alpha(theme.palette.common.black, 0.1)}`,
  padding: theme.spacing(4),
}));

// eslint-disable-next-line no-undef
const PasswordField = styled(TextField)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(1.5),
  },
}));

// eslint-disable-next-line react/prop-types
const ResetPassword = ({ isOpen, onClose }) => {
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false,
  });
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const handlePasswordChange = (field) => (event) => {
    setPasswordData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const validatePasswords = () => {
    const newErrors = {};

    if (!passwordData.oldPassword) {
      newErrors.oldPassword = 'Current password is required';
    }

    if (!passwordData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters long';
    }

    if (!passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validatePasswords();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Add your password update logic here
    console.log('Updating password:', passwordData);

    // Reset form and close modal
    setPasswordData({
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setErrors({});
    onClose();
  };

  const renderPasswordField = (label, field, value) => (
    <PasswordField
      fullWidth
      label={label}
      type={showPasswords[field] ? 'text' : 'password'}
      value={value}
      onChange={handlePasswordChange(field)}
      error={!!errors[field]}
      helperText={errors[field]}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => togglePasswordVisibility(field)} edge="end">
              {showPasswords[field] ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );

  return (
    <Modal open={isOpen} onClose={onClose} aria-labelledby="password-reset-modal">
      <ModalContent>
        <Typography
          variant="h6"
          sx={{
            mb: 3,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <LockReset color="primary" />
          Reset Password
        </Typography>

        {renderPasswordField('Current Password', 'oldPassword', passwordData.oldPassword)}
        {renderPasswordField('New Password', 'newPassword', passwordData.newPassword)}
        {renderPasswordField(
          'Confirm New Password',
          'confirmPassword',
          passwordData.confirmPassword
        )}

        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              flex: 1,
              borderRadius: 2,
              boxShadow: (theme) => `0 4px 14px 0 ${alpha(theme.palette.primary.main, 0.25)}`,
            }}
          >
            Update Password
          </Button>
          <Button variant="outlined" onClick={onClose} sx={{ flex: 1, borderRadius: 2 }}>
            Cancel
          </Button>
        </Box>
      </ModalContent>
    </Modal>
  );
};

export default ResetPassword;
