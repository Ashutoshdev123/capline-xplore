/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import {
  Grid,
  Dialog,
  Button,
  Switch,
  Select,
  Divider,
  MenuItem,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
  FormControlLabel,
  CircularProgress,
} from '@mui/material';

import { CREDENTIALING_ACTIONS } from 'src/redux/credentialing/action';

// Custom email validation regex
const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

const validationSchema = Yup.object({
  clientName: Yup.string().required('Client name is required'),
  clientId: Yup.string().required('Client ID is required'),
  officeName: Yup.string().required('Office name is required'),
  clientType: Yup.string().required('Client type is required'),
  agentName: Yup.string(),
  to: Yup.array()
    .of(Yup.string().email('Invalid email format').required('Email is required'))
    .min(1, 'The array must contain at least one email')
    .strict()
    .test(
      'is-all-emails',
      'The array must contain only valid emails',
      (value) => Array.isArray(value) && value.every((item) => typeof item === 'string')
    ),
  cc: Yup.array().of(Yup.string().email('Invalid email format').required('Email is required')),
  bcc: Yup.array().of(Yup.string().email('Invalid email format').required('Email is required')),
});

const CreateClientModal = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      clientName: '',
      clientId: '',
      officeName: '',
      to: [],
      clientType: 'NEW',
      agentName: 'NA',
      sheetURL: '',
      status: 1,
      cc: [],
      bcc: [],
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: CREDENTIALING_ACTIONS.CREATE_CLIENT,
        payload: {
          body: values,
          onSuccess: () => {
            setLoading(false);
            refetch();
            onClose();
            formik.resetForm();
          },
          onFailure: () => {
            onClose();
            setLoading(false);
          },
        },
      });
    },
  });

  // Handle pasting multiple emails
  const handleEmailPaste = (event, field) => {
    event.preventDefault();
    const pastedText = event.clipboardData.getData('text');
    const emails = pastedText
      .split(/[,\s]+/) // Split by comma or whitespace
      .map((email) => email.trim())
      .filter((email) => emailRegex.test(email)); // Only keep valid emails

    if (emails.length) {
      const currentEmails = formik.values[field];
      const uniqueEmails = [...new Set([...currentEmails, ...emails])];
      formik.setFieldValue(field, uniqueEmails);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle>Create New Client</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Client Basic Information Section */}
            <Grid item xs={6}>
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

            <Grid item xs={6}>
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

            {/* Office Information */}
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
              <Select
                fullWidth
                name="clientType"
                value={formik.values.clientType}
                onChange={formik.handleChange}
                error={formik.touched.clientType && Boolean(formik.errors.clientType)}
              >
                <MenuItem value="NEW">New</MenuItem>
                <MenuItem value="EXISTING">Existing</MenuItem>
              </Select>
            </Grid>

            {/* Email Communication Section */}
            <Grid item xs={12}>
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
                    label="To"
                    placeholder="Add email addresses"
                    error={formik.touched.to && Boolean(formik.errors.to)}
                    helperText={formik.touched.to && formik.errors.to}
                    onPaste={(e) => handleEmailPaste(e, 'to')}
                  />
                )}
              />
            </Grid>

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

            {/* Additional Information Section */}
            <Grid item xs={6}>
              <TextField
                fullWidth
                name="agentName"
                label="Agent Name"
                value={formik.values.agentName}
                onChange={formik.handleChange}
              />
            </Grid>

            <Grid item xs={6}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formik.values.status === 1}
                    onChange={(event) => {
                      formik.setFieldValue('status', event.target.checked ? 1 : 0);
                    }}
                  />
                }
                label={formik.values.status === 1 ? 'Active' : 'Inactive'}
              />
            </Grid>

            {/* Sheet URL - Full Width */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                name="sheetURL"
                label="Sheet URL"
                value={formik.values.sheetURL}
                onChange={formik.handleChange}
                error={formik.touched.sheetURL && Boolean(formik.errors.sheetURL)}
                helperText={formik.touched.sheetURL && formik.errors.sheetURL}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <Divider />

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={24} /> : 'Create Client'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateClientModal;
