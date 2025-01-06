/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import {
  Stack,
  Dialog,
  Button,
  Switch,
  Select,
  Divider,
  MenuItem,
  TextField,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  CircularProgress,
} from '@mui/material';

import { CREDENTIALING_ACTIONS } from 'src/redux/credentialing/action';

const validationSchema = Yup.object({
  clientName: Yup.string().required('Client name is required'),
  clientId: Yup.string().required('Client ID is required'),
  officeName: Yup.string().required('Office name is required'),
  clientEmail: Yup.string().email('Invalid email').required('Email is required'),
  clientType: Yup.string().required('Client type is required'),
  agentName: Yup.string(),
});

const CreateClientModal = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      clientName: '',
      clientId: '',
      officeName: '',
      clientEmail: '',
      clientType: 'NEW',
      agentName: 'NA',
      sheetURL: '',
      status: 1,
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

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle>Create New Client</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <TextField
              fullWidth
              name="clientName"
              label="Client Name"
              value={formik.values.clientName}
              onChange={formik.handleChange}
              error={formik.touched.clientName && Boolean(formik.errors.clientName)}
              helperText={formik.touched.clientName && formik.errors.clientName}
            />

            <TextField
              fullWidth
              name="clientId"
              label="Client ID"
              value={formik.values.clientId}
              onChange={formik.handleChange}
              error={formik.touched.clientId && Boolean(formik.errors.clientId)}
              helperText={formik.touched.clientId && formik.errors.clientId}
            />

            <TextField
              fullWidth
              name="officeName"
              label="Office Name"
              value={formik.values.officeName}
              onChange={formik.handleChange}
              error={formik.touched.officeName && Boolean(formik.errors.officeName)}
              helperText={formik.touched.officeName && formik.errors.officeName}
            />

            <TextField
              fullWidth
              name="clientEmail"
              label="Client Email"
              value={formik.values.clientEmail}
              onChange={formik.handleChange}
              error={formik.touched.clientEmail && Boolean(formik.errors.clientEmail)}
              helperText={formik.touched.clientEmail && formik.errors.clientEmail}
            />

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

            <TextField
              fullWidth
              name="agentName"
              label="Agent Name"
              value={formik.values.agentName}
              onChange={formik.handleChange}
            />

            <TextField
              fullWidth
              name="sheetURL"
              label="Sheet URL"
              value={formik.values.sheetURL}
              onChange={formik.handleChange}
              error={formik.touched.sheetURL && Boolean(formik.errors.sheetURL)}
              helperText={formik.touched.sheetURL && formik.errors.sheetURL}
            />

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
          </Stack>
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
