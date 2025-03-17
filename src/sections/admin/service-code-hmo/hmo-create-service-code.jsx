/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { useRef, useState, useEffect } from 'react';

import {
  Box,
  Dialog,
  Button,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from '@mui/material';

import { HMO_SERVICE_CODE_ACTIONS } from 'src/redux/hmo-service-code/action';

const validationSchema = Yup.object().shape({
  serviceCode: Yup.string().required('Service code is required'),
  patientPortion: Yup.string().required('Patient portion is required'),
  insurancePortion: Yup.string().required('Insurance portion is required'),
  amount: Yup.string().required('Amount is required'),
});

const emptyValues = {
  serviceCode: '',
  patientPortion: '',
  insurancePortion: '',
  amount: '',
};

const HmoCreateServiceCode = ({ open, onClose, refetch, pcsId, pcsName }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const formInitialized = useRef(false);
  
  const formik = useFormik({
    initialValues: emptyValues,
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: HMO_SERVICE_CODE_ACTIONS.HMO_PCS_CREATE_CODE,
        payload: {
          body: { 
            ...values, 
            pcsId,
            pcsName 
          },
          onSuccess: () => {
            setLoading(false);
            formik.resetForm({ values: emptyValues });
            onClose();
            refetch();
          },
          onFailure: (error) => {
            console.error("Error creating service code:", error);
            setLoading(false);
          },
        },
      });
    },
    enableReinitialize: true, 
  });

  useEffect(() => {
    if (formInitialized.current) {
      if (open) {
        formik.resetForm({ values: emptyValues });
      } else {
        setTimeout(() => {
          formik.resetForm({ values: emptyValues });
        }, 100); 
      }
    } else {
      formInitialized.current = true;
    }
  }, [open]);

  const handleClose = () => {
    formik.resetForm({ values: emptyValues });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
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
              name="patientPortion"
              label="Patient Portion"
              value={formik.values.patientPortion}
              onChange={formik.handleChange}
              error={formik.touched.patientPortion && Boolean(formik.errors.patientPortion)}
              helperText={formik.touched.patientPortion && formik.errors.patientPortion}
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
              name="amount"
              label="Amount"
              value={formik.values.amount}
              onChange={formik.handleChange}
              error={formik.touched.amount && Boolean(formik.errors.amount)}
              helperText={formik.touched.amount && formik.errors.amount}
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
              name="insurancePortion"
              label="Insurance Portion"
              value={formik.values.insurancePortion}
              onChange={formik.handleChange}
              error={formik.touched.insurancePortion && Boolean(formik.errors.insurancePortion)}
              helperText={formik.touched.insurancePortion && formik.errors.insurancePortion}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />
          </Box>
        </DialogContent>

        <DialogActions style={{ padding: 24 }}>
          <Button 
            onClick={handleClose} 
            variant="outlined" 
            style={{ textTransform: 'none' }}
          >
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
  pcsId: PropTypes.string,
  pcsName: PropTypes.string, 
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default HmoCreateServiceCode;