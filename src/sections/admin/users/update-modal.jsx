/* eslint-disable unused-imports/no-unused-imports */
/* eslint-disable perfectionist/sort-imports */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import PersonIcon from '@mui/icons-material/Person';
import WorkIcon from '@mui/icons-material/Work';
import GroupsIcon from '@mui/icons-material/Groups';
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
  Autocomplete,
  DialogContent,
  DialogActions,
  InputAdornment,
  CircularProgress,
  DialogContentText,
} from '@mui/material';

import { USER_ACTIONS } from 'src/redux/user/action';
import { TEAM_ACTIONS } from 'src/redux/team/action';

// Updated Validation Schema
const validationSchema = Yup.object({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  mobileNumber: Yup.string().matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  roleId: Yup.string().required('Role is required'),
  teamId: Yup.string().required('Team is required'),
});

const UpdateModal = ({ open, refetch, onClose, user, roles = [], onUpdate, onDelete }) => {
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [loading, setLoading] = useState({ update: false, delete: false });
  const dispatch = useDispatch();
  const { teams } = useSelector((reducers) => reducers.teamReducer);

  // Fetch teams on component mount
  useEffect(() => {
    dispatch({
      type: TEAM_ACTIONS.GET_ALL_TEAMS,
      payload: {
        queryParams: {
          perPage: 1000,
        },
      },
    });
  }, [dispatch]);

  const cb = () => {
    setLoading({ update: false, delete: false });
    onClose();
    refetch();
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      mobileNumber: '',
      email: '',
      roleId: '',
      teamId: '',
    },
    validationSchema,
    onSubmit: (values) => {
      const body = { ...values, email: undefined, id: user.id };
      setLoading({ ...loading, update: true });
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
        roleId: roles?.find((r) => r.alias === user.role)?.id || '',
        teamId: teams?.find((t) => t.name === user.team?.name)?.id || '',
      });
    }
  }, [user, roles, teams]);

  // Delete Confirmation Dialog
  // eslint-disable-next-line react/no-unstable-nested-components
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
              />

              {/* Mobile Number Field */}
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
              />

              {/* Role Autocomplete */}
              <Autocomplete
                fullWidth
                options={roles || []}
                getOptionLabel={(option) => option.name}
                value={
                  roles?.find((role) => role.id === formik.values.roleId) ||
                  roles?.find((r) => r.name === user?.role) ||
                  null
                }
                onChange={(_, newValue) => {
                  formik.setFieldValue('roleId', newValue?.id || '');
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Role"
                    error={formik.touched.roleId && Boolean(formik.errors.roleId)}
                    helperText={formik.touched.roleId && formik.errors.roleId}
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: (
                        <>
                          <InputAdornment position="start">
                            <WorkIcon className="text-gray-400" />
                          </InputAdornment>
                          {params.InputProps.startAdornment}
                        </>
                      ),
                    }}
                  />
                )}
              />

              {/* Team Autocomplete */}
              <Autocomplete
                fullWidth
                options={teams || []}
                getOptionLabel={(option) => option.name}
                value={
                  teams?.find((team) => team.id === formik.values.teamId) ||
                  teams?.find((t) => t.name === user?.team?.name) ||
                  null
                }
                onChange={(_, newValue) => {
                  formik.setFieldValue('teamId', newValue?.id || '');
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Team"
                    error={formik.touched.teamId && Boolean(formik.errors.teamId)}
                    helperText={formik.touched.teamId && formik.errors.teamId}
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: (
                        <>
                          <InputAdornment position="start">
                            <GroupsIcon className="text-gray-400" />
                          </InputAdornment>
                          {params.InputProps.startAdornment}
                        </>
                      ),
                    }}
                  />
                )}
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
              disabled={loading.update}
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
