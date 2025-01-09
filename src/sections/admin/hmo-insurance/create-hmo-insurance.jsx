import * as Yup from 'yup';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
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
  FormControlLabel,
  CircularProgress,
} from '@mui/material';

import { HMO_INSURANCE_ACTIONS } from 'src/redux/hmo-insurance/action';

const validationSchema = Yup.object({
  insuranceName: Yup.string()
    .required('Insurance name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
  insuranceId: Yup.number().required('Insurance ID is required'),
});

const CreateHmoInsurance = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      insuranceName: '',
      insuranceId: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: HMO_INSURANCE_ACTIONS.CREATE_HMO_INSURANCE,
        payload: {
          body: values,
          onSuccess: () => {
            setLoading(false);
            refetch();
            onClose();
          },
          onFailure: () => {
            setLoading(false);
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
          <Box>
            <Typography variant="h6" className="font-semibold">
              Create New Insurance
            </Typography>
            <Typography variant="body2" color="text.secondary" className="mt-1">
              Add a new insurance to the system
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={3} padding={2}>
            <TextField
              fullWidth
              name="insuranceName"
              label="Insurance Name"
              value={formik.values.insuranceName}
              onChange={formik.handleChange}
              error={formik.touched.insuranceName && Boolean(formik.errors.insuranceName)}
              helperText={formik.touched.insuranceName && formik.errors.insuranceName}
            />

            <TextField
              fullWidth
              name="insuranceId"
              label="Insurance ID"
              type="number"
              value={formik.values.insuranceId}
              onChange={formik.handleChange}
              error={formik.touched.insuranceId && Boolean(formik.errors.insuranceId)}
              helperText={formik.touched.insuranceId && formik.errors.insuranceId}
            />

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
              label={formik.values.status === 1 ? 'Active' : 'Inactive'}
            />
          </Stack>
        </DialogContent>

        <Divider />

        <DialogActions className="p-6">
          <Button onClick={onClose} variant="outlined">
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={24} /> : 'Create Insurance'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

CreateHmoInsurance.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default CreateHmoInsurance;
