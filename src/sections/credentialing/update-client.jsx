/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unstable-nested-components */
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';

import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import {
  Box,
  Stack,
  Dialog,
  Button,
  Switch,
  Select,
  Divider,
  MenuItem,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  CircularProgress,
  DialogContentText,
} from '@mui/material';

import { CREDENTIALING_ACTIONS } from 'src/redux/credentialing/action';

const validationSchema = Yup.object({
  clientName: Yup.string().required('Client name is required'),
  clientId: Yup.string().required('Client ID is required'),
  officeName: Yup.string().required('Office name is required'),
  clientEmail: Yup.string().email('Invalid email').required('Email is required'),
  clientType: Yup.string().required('Client type is required'),
  agentName: Yup.string(),
  sheetURL: Yup.string().url('Must be a valid URL').required('Sheet URL is required'),
});

const UpdateClientModal = ({ open, onClose, client, refetch }) => {
  const [loading, setLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      clientName: '',
      clientId: '',
      officeName: '',
      clientEmail: '',
      clientType: '',
      agentName: '',
      sheetURL: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: CREDENTIALING_ACTIONS.UPDATE_CLIENT,
        payload: {
          body: { ...values, id: client.id },
          onSuccess: () => {
            setLoading(false);
            refetch();
            onClose();
          },
          onFailure: () => {
            onClose();
            setLoading(false);
          },
        },
      });
    },
  });

  useEffect(() => {
    if (client) {
      formik.setValues({
        clientName: client.clientName || '',
        clientId: client.clientId || '',
        officeName: client.officeName || '',
        clientEmail: client.clientEmail || '',
        clientType: client.clientType || '',
        agentName: client.agentName || '',
        sheetURL: client.sheetURL || '',
        status: client.status,
      });
    }
  }, [client]);

  const handleDelete = () => {
    dispatch({
      type: CREDENTIALING_ACTIONS.DELETE_CLIENT,
      payload: {
        body: { id: client.id },
        onSuccess: () => {
          setDeleteDialogOpen(false);
          refetch();
          onClose();
        },
      },
    });
  };

  const DeleteConfirmationDialog = () => (
    <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
      <DialogTitle sx={{ color: 'error.main' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <DeleteOutlineIcon />
          <Typography>Delete Client</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <DialogContentText>Are you sure you want to delete this client?</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
        <Button onClick={handleDelete} color="error" variant="contained">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <form onSubmit={formik.handleSubmit}>
          <DialogTitle>Update Client</DialogTitle>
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
            <Button
              onClick={() => setDeleteDialogOpen(true)}
              color="error"
              startIcon={<DeleteOutlineIcon />}
              sx={{ mr: 'auto' }}
            >
              Delete
            </Button>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={24} /> : 'Update Client'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <DeleteConfirmationDialog />
    </>
  );
};

export default UpdateClientModal;
