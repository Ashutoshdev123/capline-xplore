// src/sections/admin/plan/create-plan.jsx
import * as Yup from 'yup';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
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
  employer_name: Yup.string().required('Employer name is required'),
  planType: Yup.string().required('Group name is required'),
  group_no: Yup.string().required('Group number is required'),
  annual_max: Yup.string().required('Annual max is required'),
});

const CreatePlan = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const { insurances } = useSelector((state) => state.insuranceReducer);
  const [insuranceQuery, setInsuranceQuery] = useState('');
  const [selectedInsurance, setSelectedInsurance] = useState();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      employer_name: '',
      planType: '',
      group_no: '',
      annual_max: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: PLAN_ACTIONS.CREATE_PLAN,
        payload: {
          body: { ...values, insurance_id: selectedInsurance.id, group_name: '' },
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
                Create Plan
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-1">
                Add a new insurance plan
              </Typography>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ mt: 2 }}>
          <Box display="grid" gap={3} mt={1}>
            <TextField
              fullWidth
              name="employer_name"
              label="Employer Name"
              value={formik.values.employer_name}
              onChange={formik.handleChange}
              error={formik.touched.employer_name && Boolean(formik.errors.employer_name)}
              helperText={formik.touched.employer_name && formik.errors.employer_name}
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
              name="group_no"
              label="Group Number"
              value={formik.values.group_no}
              onChange={formik.handleChange}
              error={formik.touched.group_no && Boolean(formik.errors.group_no)}
              helperText={formik.touched.group_no && formik.errors.group_no}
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

            <TextField
              fullWidth
              name="orm_link"
              label="ORM Link"
              value={formik.values.orm_link}
              onChange={formik.handleChange}
              error={formik.touched.orm_link && Boolean(formik.errors.orm_link)}
              helperText={formik.touched.orm_link && formik.errors.orm_link}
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
            {loading ? <CircularProgress size={24} /> : 'Create Plan'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

CreatePlan.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default CreatePlan;
