/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import AdjustIcon from '@mui/icons-material/Adjust';
import PersonIcon from '@mui/icons-material/Person';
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
    .required('Name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
  scope: Yup.string().required('Scope is required'),
});

const CreatePermissions = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  // this will get called when the create request is done
  const cb = () => {
    refetch();
    setLoading(false);
    onClose();
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      scope: '',
    },
    validationSchema,
    onSubmit: (values) => {
      console.log('####', values);
      setLoading(true);
      dispatch({
        type: RBAC_ACTIONS.CREATE_PERMISSION,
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
                Create New Permission
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-1">
                Add a new permission to the system
              </Typography>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={3} padding={2}>
            {/* Name Field */}
            <TextField
              fullWidth
              name="name"
              label="Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon className="text-gray-400" />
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

            {/* Email Field */}
            <TextField
              fullWidth
              name="scope"
              label="Scope"
              value={formik.values.scope}
              onChange={formik.handleChange}
              error={formik.touched.scope && Boolean(formik.errors.scope)}
              helperText={formik.touched.scope && formik.errors.scope}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AdjustIcon className="text-gray-400" />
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
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Permission'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreatePermissions;
