/* eslint-disable unused-imports/no-unused-imports */
/* eslint-disable perfectionist/sort-imports */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unstable-nested-components */
import * as Yup from 'yup';
import { useFormik } from 'formik';
/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react';

import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import PersonIcon from '@mui/icons-material/Person';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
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
  DialogContentText,
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { USER_ACTIONS } from 'src/redux/user/action';

// Validation Schema
const validationSchema = Yup.object({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  mobileNumber: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
    .required('Phone number is required'),
});

const UpdateModal = ({ open, refetch, onClose, user, onUpdate, onDelete }) => {
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [loading, setLoading] = useState({ update: false, delete: false });
  const dispatch = useDispatch();

  // this will get called when the create request is done
  const cb = () => {
    setLoading({ update: false, delete: false });
    onClose();
    refetch();
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      mobileNumber: '',
    },
    validationSchema,
    onSubmit: (values) => {
      const body = { ...values, email: undefined, id: user.id };
      console.log(body);
      setLoading(true);
      dispatch({
        type: USER_ACTIONS.UPDATE_USER,
        payload: {
          body,
          cb,
        },
      });
    },
  });

  // Update form values when user prop changes
  useEffect(() => {
    if (user) {
      formik.setValues({
        name: user.name || '',
        email: user.email || '',
        mobileNumber: user.mobileNumber || '',
      });
    }
  }, [user]);

  // Delete Confirmation Dialog
  const DeleteConfirmationDialog = () => (
    <Dialog
      open={deleteConfirmOpen}
      onClose={() => setDeleteConfirmOpen(false)}
      PaperProps={{
        className: 'rounded-lg',
      }}
    >
      <DialogTitle className="bg-red-50">
        <Box className="flex items-center gap-2 text-red-600">
          <DeleteOutlineIcon />
          <Typography variant="h6">Confirm Delete</Typography>
        </Box>
      </DialogTitle>
      <DialogContent className="mt-4">
        <DialogContentText>
          Are you sure you want to delete this user? This action cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions className="p-4">
        <Button
          onClick={() => setDeleteConfirmOpen(false)}
          variant="outlined"
          className="normal-case"
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            onDelete(user.id);
            setDeleteConfirmOpen(false);
            onClose();
          }}
          variant="contained"
          color="error"
          className="normal-case"
        >
          Delete User
        </Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          className: 'rounded-lg',
        }}
      >
        <form style={{ padding: '8px' }} onSubmit={formik.handleSubmit}>
          <DialogTitle className="bg-gray-50 px-6 py-4">
            <Box className="flex justify-between items-center">
              <Box>
                <Typography variant="h6" className="font-semibold">
                  Update User
                </Typography>
                <Typography variant="body2" color="text.secondary" className="mt-1">
                  Update user information and permissions
                </Typography>
              </Box>
            </Box>
          </DialogTitle>

          <DialogContent>
            <Stack spacing={3} padding={2}>
              {/* Form Fields */}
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
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: 'rgba(0, 0, 0, 0.23)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(0, 0, 0, 0.87)',
                    },
                  },
                }}
              />

              <TextField
                fullWidth
                name="email"
                disabled
                label="Email Address"
                value={user?.email}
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
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: 'rgba(0, 0, 0, 0.23)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(0, 0, 0, 0.87)',
                    },
                  },
                }}
              />

              <TextField
                fullWidth
                name="mobileNumber"
                label="Mobile Number"
                value={formik.values.mobileNumber}
                onChange={formik.handleChange}
                error={formik.touched.mobileNumber && Boolean(formik.errors.mobileNumber)}
                helperText={formik.touched.mobileNumber && formik.errors.mobileNumber}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon className="text-gray-400" />
                    </InputAdornment>
                  ),
                  sx: {
                    padding: '4px 8px',
                    '& input': {
                      padding: '8px 12px',
                    },
                  },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: 'rgba(0, 0, 0, 0.23)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(0, 0, 0, 0.87)',
                    },
                  },
                }}
              />
            </Stack>
          </DialogContent>

          <Divider />

          <DialogActions className="p-6">
            <Button
              onClick={() => setDeleteConfirmOpen(true)}
              variant="outlined"
              color="error"
              startIcon={<DeleteOutlineIcon />}
              className="normal-case mr-auto"
            >
              Delete User
            </Button>
            <Button onClick={onClose} variant="outlined" className="normal-case">
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              className="normal-case bg-blue-600 hover:bg-blue-700"
            >
              {loading.update ? <CircularProgress size={24} color="inherit" /> : 'Save Changes'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmationDialog />
    </>
  );
};

export default UpdateModal;
