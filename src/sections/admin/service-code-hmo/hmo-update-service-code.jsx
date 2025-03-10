/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';

import {
  Box,
  Dialog,
  Button,
  Switch,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  FormControlLabel,
} from '@mui/material';

import { SERVICE_CODE_ACTIONS } from 'src/redux/service-codes/action';

const validationSchema = Yup.object({
  serviceCode: Yup.string().required('Service Code  is required'),
  frequency: Yup.string().required('Frequency Code  is required'),
  toothCovered: Yup.string(),
  ageLimit: Yup.string(),
  perAuthNeeded: Yup.string(),
  downgradeApplicable: Yup.string(),
  status: Yup.boolean(),
});

const HmoUpdateServiceCode = ({ open, onClose, serviceCode, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      serviceCode: '',
      frequency: '',
      toothCovered: '',
      ageLimit: '18-25',
      perAuthNeeded: 'No',
      downgradeApplicable: 'No',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: SERVICE_CODE_ACTIONS.UPDATE_SERVICE_CODE,
        payload: {
          body: { ...values, id: serviceCode?.id },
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

  useEffect(() => {
    if (serviceCode) {
      formik.setValues({
        serviceCode: serviceCode.serviceCode,
        frequency: serviceCode.coverageFrequency,
        toothCovered: serviceCode.toothCovered,
        ageLimit: serviceCode.age,
        perAuthNeeded: serviceCode.preAuthNeeded,
        downgradeApplicable: serviceCode.downgradeApplicable,
        status: serviceCode.status,
      });
    }
  }, [serviceCode]);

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
                Update Service Code
              </Typography>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Box sx={{ mt: 2 }} display="grid" gap={3}>
            <TextField
              fullWidth
              name="serviceCode"
              label="Service Code"
              value={formik.values.serviceCode}
              onChange={formik.handleChange}
              error={formik.touched.serviceCode && Boolean(formik.errors.serviceCode)}
              helperText={formik.touched.serviceCode && formik.errors.serviceCode}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />
            <TextField
              fullWidth
              name="frequency"
              label="Frequency"
              value={formik.values.frequency}
              onChange={formik.handleChange}
              error={formik.touched.frequency && Boolean(formik.errors.frequency)}
              helperText={formik.touched.frequency && formik.errors.frequency}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />
            <TextField
              fullWidth
              name="toothCovered"
              label="Tooth Covered"
              value={formik.values.toothCovered}
              onChange={formik.handleChange}
              error={formik.touched.toothCovered && Boolean(formik.errors.toothCovered)}
              helperText={formik.touched.toothCovered && formik.errors.toothCovered}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />
            <TextField
              fullWidth
              name="ageLimit"
              label="Age Limit"
              value={formik.values.ageLimit}
              onChange={formik.handleChange}
              error={formik.touched.ageLimit && Boolean(formik.errors.ageLimit)}
              helperText={formik.touched.ageLimit && formik.errors.ageLimit}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />
            <TextField
              fullWidth
              name="perAuthNeeded"
              label="Pre Auth Needed"
              value={formik.values.perAuthNeeded}
              onChange={formik.handleChange}
              error={formik.touched.perAuthNeeded && Boolean(formik.errors.perAuthNeeded)}
              helperText={formik.touched.perAuthNeeded && formik.errors.perAuthNeeded}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />
            <TextField
              fullWidth
              name="downgradeApplicable"
              label="Downgrade Applicable"
              value={formik.values.downgradeApplicable}
              onChange={formik.handleChange}
              error={
                formik.touched.downgradeApplicable && Boolean(formik.errors.downgradeApplicable)
              }
              helperText={formik.touched.downgradeApplicable && formik.errors.downgradeApplicable}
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
            {loading ? <CircularProgress size={24} /> : 'Update'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

HmoUpdateServiceCode.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  serviceCode: PropTypes.object,
  refetch: PropTypes.func.isRequired,
};

export default HmoUpdateServiceCode;
