/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import React, { useState, useEffect } from 'react';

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

const UpdateHmoInsurance = ({ open, onClose, insurance, refetch }) => {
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
        type: HMO_INSURANCE_ACTIONS.UPDATE_HMO_INSURANCE,
        payload: {
          body: { ...values, id: insurance.id },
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

  useEffect(() => {
    if (insurance) {
      formik.setValues({
        insuranceName: insurance.insuranceName || '',
        insuranceId: insurance.insuranceId || '',
        status: insurance.status || 1,
      });
    }
  }, [insurance]);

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
              Update Insurance
            </Typography>
            <Typography variant="body2" color="text.secondary" className="mt-1">
              Modify insurance information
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
            {loading ? <CircularProgress size={24} /> : 'Update Insurance'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

UpdateHmoInsurance.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
  insurance: PropTypes.object.isRequired,
};

export default UpdateHmoInsurance;
