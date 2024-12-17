/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import WorkIcon from '@mui/icons-material/Work';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';
import {
  Box,
  Stack,
  Dialog,
  Button,
  Switch,
  Divider,
  MenuItem,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  CircularProgress,
  FormControlLabel,
} from '@mui/material';

import { USER_ACTIONS } from 'src/redux/user/action';

// Validation Schema
const validationSchema = Yup.object({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  roleId: Yup.string().required('Role is required'),
});

const CreateUser = ({ open, onClose, roles = [], refetch }) => {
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
      email: '',
      roleId: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log(values);
      setLoading(true);
      dispatch({
        type: USER_ACTIONS.CREATE_USER,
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
                Create New User
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-1">
                Add a new user to the system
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
              label="Full Name"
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
              name="email"
              label="Email Address"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon className="text-gray-400" />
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

            {/* Role Dropdown */}
            <TextField
              fullWidth
              select
              name="roleId"
              label="Role"
              value={formik.values.roleId}
              onChange={formik.handleChange}
              error={formik.touched.roleId && Boolean(formik.errors.roleId)}
              helperText={formik.touched.roleId && formik.errors.roleId}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <WorkIcon className="text-gray-400" />
                  </InputAdornment>
                ),
              }}
            >
              {roles.map((role) => (
                <MenuItem key={role.id} value={role.id}>
                  {role.name}
                </MenuItem>
              ))}
            </TextField>

            {/* Status Toggle */}
            <FormControlLabel
              control={
                <Switch
                  checked={formik.values.status === 1}
                  onChange={(event) => {
                    formik.setFieldValue('status', event.target.checked ? 1 : 0);
                  }}
                  color="primary"
                />
              }
              label={
                <Typography variant="body2" color="text.secondary">
                  {formik.values.status === 1 ? 'Active' : 'Inactive'}
                </Typography>
              }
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
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Create User'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateUser;
