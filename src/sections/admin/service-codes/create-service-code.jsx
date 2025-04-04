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

const CreateServiceCode = ({ open, onClose, refetch, planId }) => {
  const [loading, setLoading] = useState(false);
  const [showForceDialog, setShowForceDialog] = useState(false);
  const [forcePayload, setForcePayload] = useState(null);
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
      if (!planId) {
        setLoading(false);
        alert("Plan ID is required.");
        return;
      }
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
          onDuplicate: (existingData) => {
            setLoading(false);
            setForcePayload({ ...values, force: 1, plan_id: planId });
            setShowForceDialog(true);
          },
        },
      });
    }
  });
  const handleForceCreate = () => {
    setShowForceDialog(false);
    setLoading(true);
    dispatch({
      type: SERVICE_CODE_ACTIONS.CREATE_SERVICE_CODE,
      payload: {
        body: forcePayload,
        onSuccess: () => {
          setLoading(false);
          onClose();
          refetch();
        },
        onFailure: () => setLoading(false),
      },
    });
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ style: { borderRadius: 8 } }}>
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
              <TextField fullWidth name="service_code" label="Service Code" {...formik.getFieldProps('service_code')} error={formik.touched.service_code && Boolean(formik.errors.service_code)} helperText={formik.touched.service_code && formik.errors.service_code} />
              <TextField fullWidth name="frequency" label="Frequency" {...formik.getFieldProps('frequency')} error={formik.touched.frequency && Boolean(formik.errors.frequency)} helperText={formik.touched.frequency && formik.errors.frequency} />
              <TextField fullWidth name="tooth_covered" label="Tooth Covered" {...formik.getFieldProps('tooth_covered')} />
              <TextField fullWidth name="age_limit" label="Age Limit" {...formik.getFieldProps('age_limit')} />
              <TextField fullWidth name="pre_auth_needed" label="Pre Auth Needed" {...formik.getFieldProps('pre_auth_needed')} />
              <TextField fullWidth name="downgrade_applicable" label="Downgrade Applicable" {...formik.getFieldProps('downgrade_applicable')} />
              <FormControlLabel control={<Switch checked={formik.values.status === 1} onChange={(e) => formik.setFieldValue('status', e.target.checked ? 1 : 0)} />} label={<Typography variant="body2" color="text.secondary">{formik.values.status === 1 ? 'Active' : 'Inactive'}</Typography>} />
            </Box>
          </DialogContent>

          <DialogActions style={{ padding: 24 }}>
            <Button onClick={onClose} variant="outlined" style={{ textTransform: 'none' }}>Cancel</Button>
            <Button type="submit" variant="contained" style={{ textTransform: 'none', backgroundColor: '#2563EB' }} disabled={loading}>{loading ? <CircularProgress size={24} /> : 'Create'}</Button>
          </DialogActions>
        </form>
      </Dialog>
      <Dialog open={showForceDialog} onClose={() => setShowForceDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle style={{ backgroundColor: '#F9FAFB', padding: '16px 24px' }}>
          <Typography variant="h6" style={{ fontWeight: 600, textAlign: 'center' }}>Duplicate Detected</Typography>
        </DialogTitle>
        <DialogContent>
          <Typography>A similar service code already exists.</Typography>
          <Typography style={{ color: 'red', marginTop: 16 }}>Do you want to proceed and force create a new one?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowForceDialog(false)} variant="outlined">Cancel</Button>
          <Button onClick={handleForceCreate} variant="contained" color="primary">Force Create</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

CreateServiceCode.propTypes = {
  planId: PropTypes.string,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default CreateServiceCode;
