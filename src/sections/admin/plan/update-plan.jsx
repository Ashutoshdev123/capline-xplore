/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
// src/sections/admin/plan/update-plan.jsx
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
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

import { PLAN_ACTIONS } from 'src/redux/plan/action';

const validationSchema = Yup.object({
  employerName: Yup.string().required('Employer name is required'),
  planType: Yup.string().required('Group name is required'),
  groupNumber: Yup.string().required('Group number is required'),
  annual_max: Yup.string().required('Annual max is required'),
});

const UpdatePlan = ({ open, onClose, plan, refetch }) => {
  const [loading, setLoading] = useState(false);
  const { insurances } = useSelector((state) => state.insuranceReducer);
  const [insuranceQuery, setInsuranceQuery] = useState('');
  const [selectedInsurance, setSelectedInsurance] = useState();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      employerName: '',
      planType: '',
      groupNumber: '',
      annualMax: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: PLAN_ACTIONS.UPDATE_PLAN,
        payload: {
          body: { ...values, id: plan?.id, insuranceId: selectedInsurance.id },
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
    if (plan) {
      const insurance = insurances.find((i) => i.id === plan.insurance.id);
      setSelectedInsurance(insurance);
      formik.setValues({
        employerName: plan.employerName || '',
        planType: plan.planType || '',
        groupNumber: plan.groupNumber || '',
        annual_max: plan.annualMax || '',
        status: plan.status,
      });
    }
  }, [plan]);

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
                Update Plan
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-1">
                Update insurance plan details
              </Typography>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ mt: 2 }}>
          <Box display="grid" gap={3} mt={1}>
            <TextField
              fullWidth
              name="employerName"
              label="Employer Name"
              value={formik.values.employerName}
              onChange={formik.handleChange}
              error={formik.touched.employerName && Boolean(formik.errors.employerName)}
              helperText={formik.touched.employerName && formik.errors.employerName}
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
              name="planType"
              label="Plan Type"
              value={formik.values.planType}
              onChange={formik.handleChange}
              error={formik.touched.planType && Boolean(formik.errors.planType)}
              helperText={formik.touched.planType && formik.errors.planType}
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
              name="groupNumber"
              label="Group Number"
              value={formik.values.groupNumber}
              onChange={formik.handleChange}
              error={formik.touched.groupNumber && Boolean(formik.errors.groupNumber)}
              helperText={formik.touched.groupNumber && formik.errors.groupNumber}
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
              name="annual_max"
              label="Annual Max"
              value={formik.values.annual_max}
              onChange={formik.handleChange}
              error={formik.touched.annual_max && Boolean(formik.errors.annual_max)}
              helperText={formik.touched.annual_max && formik.errors.annual_max}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />

            <Autocomplete
              getOptionLabel={(option) => option.insuranceName}
              options={insurances}
              ListboxProps={{
                sx: {
                  maxHeight: '300px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  boxShadow: '10px 10px 5px 0px rgba(0,0,0,0.75)',
                  '& .MuiAutocomplete-option': {
                    borderBottom: '1px solid #f0f0f0',
                    '&:last-child': {
                      borderBottom: 'none',
                    },
                  },
                },
              }}
              renderOption={(props, option) => (
                <li {...props}>
                  <Box>
                    <Box>{option.insuranceName}</Box>
                  </Box>
                </li>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Insurance"
                  value={insuranceQuery}
                  onChange={(e) => setInsuranceQuery(e.target.value)}
                  variant="outlined"
                  size="small"
                />
              )}
              value={selectedInsurance}
              onChange={(event, newValue) => {
                setSelectedInsurance(newValue);
              }}
              isOptionEqualToValue={(option, value) => option.insuranceName === value.insuranceName}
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
            {loading ? <CircularProgress size={24} /> : 'Update Plan'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

UpdatePlan.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  plan: PropTypes.object,
  refetch: PropTypes.func.isRequired,
};

export default UpdatePlan;
