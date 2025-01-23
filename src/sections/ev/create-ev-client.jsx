import * as Yup from 'yup';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import {
  Box,
  Grid,
  Dialog,
  Button,
  Switch,
  TextField,
  Typography,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
  CircularProgress,
  FormControlLabel,
} from '@mui/material';

import { EV_ACTIONS } from 'src/redux/ev/action';

const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

const validationSchema = Yup.object({
  clientName: Yup.string().required('Client name is required'),
  clientId: Yup.string().required('Client ID is required'),
  officeName: Yup.string().required('Office name is required'),
  clientEmail: Yup.string().email('Invalid email').required('Login Id is required'),
  sheetURL: Yup.string().url('Invalid URL').required('Sheet URL is required'),
  cc: Yup.array().of(Yup.string().email('Invalid email format').required('Email is required')),
  bcc: Yup.array().of(Yup.string().email('Invalid email format').required('Email is required')),
});

const CreateEvClient = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      clientName: '',
      clientId: '',
      officeName: '',
      clientEmail: '',
      sheetURL: '',
      to:[],
      isEmailVerified: false,
      status: 1,
      cc: [],
      bcc: [],
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: EV_ACTIONS.CREATE_CLIENT,
        payload: {
          body: values,
          onSuccess: () => {
            setLoading(false);
            onClose();
            refetch();
          },
          onFailure: () => setLoading(false),
        },
      });
    },
  });

  const handleEmailPaste = (event, field) => {
    event.preventDefault();
    const pastedText = event.clipboardData.getData('text');
    const emails = pastedText
      .split(/[,\s]+/)
      .map((email) => email.trim())
      .filter((email) => emailRegex.test(email));

    if (emails.length) {
      const currentEmails = formik.values[field];
      const uniqueEmails = [...new Set([...currentEmails, ...emails])];
      formik.setFieldValue(field, uniqueEmails);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ className: 'rounded-lg' }}
    >
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle className="bg-gray-50 px-6 py-4">
          <Box className="flex justify-between items-center">
            <Box>
              <Typography variant="h6" className="font-semibold">
                Create EV Client
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-1">
                Add a new EV client to the system
              </Typography>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ mt: 2 }}>
          <Box display="grid" gap={3}>
            <Grid container spacing={3}>
              <Grid item xs={6} sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  name="clientName"
                  label="Client Name"
                  value={formik.values.clientName}
                  onChange={formik.handleChange}
                  error={formik.touched.clientName && Boolean(formik.errors.clientName)}
                  helperText={formik.touched.clientName && formik.errors.clientName}
                />
              </Grid>

              <Grid item xs={6} sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  name="clientId"
                  label="Client ID"
                  value={formik.values.clientId}
                  onChange={formik.handleChange}
                  error={formik.touched.clientId && Boolean(formik.errors.clientId)}
                  helperText={formik.touched.clientId && formik.errors.clientId}
                />
              </Grid>
            </Grid>

            <Grid container spacing={3}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  name="officeName"
                  label="Office Name"
                  value={formik.values.officeName}
                  onChange={formik.handleChange}
                  error={formik.touched.officeName && Boolean(formik.errors.officeName)}
                  helperText={formik.touched.officeName && formik.errors.officeName}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  fullWidth
                  name="clientEmail"
                  label="Login Id"
                  value={formik.values.clientEmail}
                  onChange={formik.handleChange}
                  error={formik.touched.clientEmail && Boolean(formik.errors.clientEmail)}
                  helperText={formik.touched.clientEmail && formik.errors.clientEmail}
                />
              </Grid>
            </Grid>

            <Grid item xs={6}>
              <Autocomplete
                multiple
                freeSolo
                options={[]}
                value={formik.values.to}
                onChange={(_, newValue) => {
                  formik.setFieldValue('to', newValue);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Email"
                    placeholder="Email"
                    error={formik.touched.to && Boolean(formik.errors.to)}
                    helperText={formik.touched.to && formik.errors.to}
                    onPaste={(e) => handleEmailPaste(e, 'to')}
                  />
                )}
              />
            </Grid>

            <Grid container spacing={3}>
              <Grid item xs={6}>
                <Autocomplete
                  multiple
                  freeSolo
                  options={[]}
                  value={formik.values.cc}
                  onChange={(_, newValue) => {
                    formik.setFieldValue('cc', newValue);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="CC"
                      placeholder="Add email addresses"
                      error={formik.touched.cc && Boolean(formik.errors.cc)}
                      helperText={formik.touched.cc && formik.errors.cc}
                      onPaste={(e) => handleEmailPaste(e, 'cc')}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={6}>
                <Autocomplete
                  multiple
                  freeSolo
                  options={[]}
                  value={formik.values.bcc}
                  onChange={(_, newValue) => {
                    formik.setFieldValue('bcc', newValue);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="BCC"
                      placeholder="Add email addresses"
                      error={formik.touched.bcc && Boolean(formik.errors.bcc)}
                      helperText={formik.touched.bcc && formik.errors.bcc}
                      onPaste={(e) => handleEmailPaste(e, 'bcc')}
                    />
                  )}
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              name="sheetURL"
              label="Sheet URL"
              value={formik.values.sheetURL}
              onChange={formik.handleChange}
              error={formik.touched.sheetURL && Boolean(formik.errors.sheetURL)}
              helperText={formik.touched.sheetURL && formik.errors.sheetURL}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />

            <FormControlLabel
              control={
                <Switch
                  checked={formik.values.isEmailVerified}
                  onChange={(e) => formik.setFieldValue('isEmailVerified', e.target.checked)}
                />
              }
              label={
                <Typography variant="body2" color="text.secondary">
                  Email Verified
                </Typography>
              }
            />

            <FormControlLabel
              control={
                <Switch
                  checked={formik.values.status === 1}
                  onChange={(e) => formik.setFieldValue('status', e.target.checked ? 1 : 0)}
                />
              }
              label={
                <Typography variant="body2" color="text.secondary">
                  {formik.values.status === 1 ? 'Active' : 'Inactive'}
                </Typography>
              }
            />
          </Box>
        </DialogContent>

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
            {loading ? <CircularProgress size={24} /> : 'Create Client'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

CreateEvClient.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default CreateEvClient;
