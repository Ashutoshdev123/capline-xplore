/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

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
  Autocomplete,
  DialogContent,
  DialogActions,
  FormControlLabel,
  CircularProgress,
} from '@mui/material';

import { HMO_PCS_ACTIONS } from 'src/redux/hmo-pcs/action';
import { HMO_INSURANCE_ACTIONS } from 'src/redux/hmo-insurance/action';

const validationSchema = Yup.object({
  pcsName: Yup.string()
    .required('PCS name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
  coverageBook: Yup.string().required('Coverage Book is required'),
  insuranceId: Yup.string().required('Insurance is required'),
});

const UpdateHmoPcs = ({ open, onClose, pcs, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { hmoInsurances } = useSelector((state) => state.hmoInsuranceReducer);

  useEffect(() => {
    dispatch({
      type: HMO_INSURANCE_ACTIONS.GET_ALL_HMO_INSURANCES,
      payload: { queryParams: {} },
    });
  }, []);

  const formik = useFormik({
    initialValues: {
      pcsName: '',
      coverageBook: '',
      insuranceId: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: HMO_PCS_ACTIONS.UPDATE_HMO_PCS,
        payload: {
          body: { ...values, id: pcs.id },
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
    if (pcs) {
      formik.setValues({
        pcsName: pcs.pcsName || '',
        coverageBook: pcs.coverageBook || '',
        insuranceId: pcs.insurance.id || '',
        status: pcs.status,
      });
    }
  }, [pcs]);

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
              Update PCS
            </Typography>
            <Typography variant="body2" color="text.secondary" className="mt-1">
              Modify PCS information
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={3} padding={2}>
            <TextField
              fullWidth
              name="pcsName"
              label="PCS Name"
              value={formik.values.pcsName}
              onChange={formik.handleChange}
              error={formik.touched.pcsName && Boolean(formik.errors.pcsName)}
              helperText={formik.touched.pcsName && formik.errors.pcsName}
            />

            <TextField
              fullWidth
              name="coverageBook"
              label="Coverage Book"
              value={formik.values.coverageBook}
              onChange={formik.handleChange}
              error={formik.touched.coverageBook && Boolean(formik.errors.coverageBook)}
              helperText={formik.touched.coverageBook && formik.errors.coverageBook}
            />

            <Autocomplete
              options={hmoInsurances}
              getOptionLabel={(option) => option.insuranceName}
              value={
                hmoInsurances.find((insurance) => insurance.id === formik.values.insuranceId) ||
                null
              }
              onChange={(_, newValue) => {
                formik.setFieldValue('insuranceId', newValue ? newValue.id : '');
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Insurance"
                  error={formik.touched.insuranceId && Boolean(formik.errors.insuranceId)}
                  helperText={formik.touched.insuranceId && formik.errors.insuranceId}
                />
              )}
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
            {loading ? <CircularProgress size={24} /> : 'Update PCS'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

UpdateHmoPcs.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
  pcs: PropTypes.object.isRequired,
};

export default UpdateHmoPcs;
