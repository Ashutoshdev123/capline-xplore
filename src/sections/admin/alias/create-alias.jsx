// src/sections/admin/aliases/create-alias.jsx
import * as Yup from 'yup';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import {
  Box,
  Stack,
  Dialog,
  Button,
  Switch,
  Divider,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  FormControlLabel,
} from '@mui/material';

import { ALIAS_ACTIONS } from 'src/redux/alias/action';

const validationSchema = Yup.object({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
  description: Yup.string()
    .required('Description is required')
    .max(500, 'Description should not exceed 500 characters'),
});

const CreateAlias = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: ALIAS_ACTIONS.CREATE_ALIAS,
        payload: {
          body: values,
          cb: () => {
            setLoading(false);
            onClose();
            refetch();
          },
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
                Create New Alias
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-1">
                Add a new alias to the system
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
              label="Alias Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />

            {/* Description Field */}
            <TextField
              fullWidth
              name="description"
              label="Description"
              multiline
              rows={4}
              value={formik.values.description}
              onChange={formik.handleChange}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
            />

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
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Alias'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

CreateAlias.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default CreateAlias;
