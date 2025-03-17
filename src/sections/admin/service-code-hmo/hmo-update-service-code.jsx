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
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from '@mui/material';

import { HMO_SERVICE_CODE_ACTIONS } from 'src/redux/hmo-service-code/action';

const validationSchema = Yup.object({
    serviceCode: Yup.string().required('Service code is required'),
    pcsName: Yup.string().required('PCS name is required'),
    patientPortion: Yup.string().required('Patient portion is required'),
    insurancePortion: Yup.string().required('Insurance portion is required'),
    amount: Yup.string().required('Amount is required'),
    pcsId: Yup.string().required('PCS ID is required'),
});

const HmoUpdateServiceCode = ({ open, onClose, serviceCode, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      serviceCode: '',
      pcsName: '',
      patientPortion: '',
      insurancePortion: '',
      amount: '',
      pcsId: '',
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: HMO_SERVICE_CODE_ACTIONS.HMO_PCS_PATCH_CODE,
        payload: {
          body: { 
            ...values, 
            id: serviceCode?.id 
          },
          onSuccess: () => {
            setLoading(false);
            onClose();
            refetch();
          },
          onFailure: (error) => {
            setLoading(false);
          },
        },
      });
    },
  });

  useEffect(() => {
    if (serviceCode) {
      formik.setValues({
        serviceCode: serviceCode.serviceCode || '',
        pcsName: serviceCode.pcsName || '',
        patientPortion: serviceCode.patientPortion || '',
        insurancePortion: serviceCode.insurancePortion || '',
        amount: serviceCode.amount || '',
        pcsId: serviceCode.pcsId || '', 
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
            <input 
              type="hidden" 
              name="pcsId" 
              value={formik.values.pcsId} 
            />
            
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
              name="pcsName"
              label="Pcs Name"
              value={formik.values.pcsName}
              onChange={formik.handleChange}
              error={formik.touched.pcsName && Boolean(formik.errors.pcsName)}
              helperText={formik.touched.pcsName && formik.errors.pcsName}
              InputProps={{
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
                readOnly: true, 
              }}
              disabled 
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
