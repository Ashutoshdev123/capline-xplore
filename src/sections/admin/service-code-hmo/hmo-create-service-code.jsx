import * as Yup from 'yup';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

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
  service_code: Yup.string().required('Service Code is required'),
  frequency: Yup.string().required('Frequency is required'),
  tooth_covered: Yup.string(),
  age_limit: Yup.string(),
  pre_auth_needed: Yup.string(),
  downgrade_applicable: Yup.string(),
  status: Yup.number(),
});

const HmoCreateServiceCode = ({ open, onClose, refetch, planId }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      service_code: '',
      frequency: '',
      tooth_covered: '',
      age_limit: '-',
      pre_auth_needed: 'No',
      downgrade_applicable: 'No',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: SERVICE_CODE_ACTIONS.CREATE_SERVICE_CODE,
        payload: {
          body: { ...values, plan_id: planId },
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
      PaperProps={{ style: { borderRadius: 8 } }}
    >
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle style={{ backgroundColor: '#F9FAFB', padding: '16px 24px' }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" style={{ fontWeight: 600 }}>
              Create Service Code
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Box sx={{ mt: 2 }} display="grid" gap={3}>
            <TextField
              fullWidth
              name="service_code"
              label="Service Code"
              value={formik.values.service_code}
              onChange={formik.handleChange}
              error={formik.touched.service_code && Boolean(formik.errors.service_code)}
              helperText={formik.touched.service_code && formik.errors.service_code}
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
              name="tooth_covered"
              label="Tooth Covered"
              value={formik.values.tooth_covered}
              onChange={formik.handleChange}
              error={formik.touched.tooth_covered && Boolean(formik.errors.tooth_covered)}
              helperText={formik.touched.tooth_covered && formik.errors.tooth_covered}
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
              name="age_limit"
              label="Age Limit"
              value={formik.values.age_limit}
              onChange={formik.handleChange}
              error={formik.touched.age_limit && Boolean(formik.errors.age_limit)}
              helperText={formik.touched.age_limit && formik.errors.age_limit}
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
              name="pre_auth_needed"
              label="Pre Auth Needed"
              value={formik.values.pre_auth_needed}
              onChange={formik.handleChange}
              error={formik.touched.pre_auth_needed && Boolean(formik.errors.pre_auth_needed)}
              helperText={formik.touched.pre_auth_needed && formik.errors.pre_auth_needed}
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
              name="downgrade_applicable"
              label="Downgrade Applicable"
              value={formik.values.downgrade_applicable}
              onChange={formik.handleChange}
              error={
                formik.touched.downgrade_applicable && Boolean(formik.errors.downgrade_applicable)
              }
              helperText={formik.touched.downgrade_applicable && formik.errors.downgrade_applicable}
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

        <DialogActions style={{ padding: 24 }}>
          <Button onClick={onClose} variant="outlined" style={{ textTransform: 'none' }}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            style={{
              textTransform: 'none',
              backgroundColor: '#2563EB',
              '&:hover': {
                backgroundColor: '#1D4ED8',
              },
            }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Create'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

HmoCreateServiceCode.propTypes = {
  planId: PropTypes.string,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default HmoCreateServiceCode;
