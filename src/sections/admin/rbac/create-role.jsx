/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import SecurityIcon from '@mui/icons-material/Security';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import {
  Box,
  Stack,
  Dialog,
  Button,
  Divider,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  CircularProgress,
} from '@mui/material';

import { RBAC_ACTIONS } from 'src/redux/rbac/action';

// Validation Schema
const validationSchema = Yup.object({
  name: Yup.string()
    .required('Role name is required')
    .min(2, 'Role name should be at least 2 characters')
    .max(50, 'Role name should not exceed 50 characters'),
  alias: Yup.string().required('Alias is required'),
});

const CreateRole = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  // Callback function after successful role creation
  const cb = () => {
    refetch();
    setLoading(false);
    onClose();
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      alias: '',
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: RBAC_ACTIONS.CREATE_NEW_ROLE,
        payload: {
          body: values,
          cb,
        },
      });
    },
  });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        className: 'rounded-lg',
      }}
    >
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle className="bg-gray-50 px-6 py-4">
          <Box className="flex justify-between items-center">
            <Box>
              <Typography variant="h6" className="font-semibold">
                Create New Role
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-1">
                Add a new role to the system
              </Typography>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={3} padding={2}>
            {/* Role Name Field */}
            <TextField
              fullWidth
              name="name"
              label="Role Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SecurityIcon className="text-gray-400" />
                  </InputAdornment>
                ),
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />

            {/* Role Alias Field */}
            <TextField
              fullWidth
              name="alias"
              label="Role Alias"
              placeholder="action:Resource"
              value={formik.values.alias}
              onChange={formik.handleChange}
              error={formik.touched.alias && Boolean(formik.errors.alias)}
              helperText={
                (formik.touched.alias && formik.errors.alias) ||
                'Format: action:Resource (e.g., create:User)'
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AlternateEmailIcon className="text-gray-400" />
                  </InputAdornment>
                ),
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />
          </Stack>
        </DialogContent>

        <Divider />

        <DialogActions className="p-6">
          <Button onClick={onClose} variant="outlined" className="normal-case">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            className="normal-case bg-blue-600 hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Role'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateRole;
