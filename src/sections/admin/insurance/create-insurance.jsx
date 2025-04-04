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

import { INSURANCE_ACTIONS } from 'src/redux/insurance/action';

const validationSchema = Yup.object({
  insuranceName: Yup.string().required('Insurance name is required'),
});

const CreateInsurance = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const [showForceDialog, setShowForceDialog] = useState(false); 
  const [forcePayload, setForcePayload] = useState(null); 
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      insuranceName: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: INSURANCE_ACTIONS.CREATE_INSURANCE,
        payload: {
          body: values,
          onSuccess: () => {
            setLoading(false);
            onClose();
            refetch();
          },
          onFailure: () => setLoading(false),
          onDuplicate: (existingData) => {
            setLoading(false);
            setForcePayload({ ...values, force: 1 }); 
            setShowForceDialog(true); 
          },
        },
      });
    },
  });
  const handleForceCreate = () => {
    setShowForceDialog(false);
    setLoading(true);
    dispatch({
      type: INSURANCE_ACTIONS.CREATE_INSURANCE,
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
                  Create Insurance
                </Typography>
                <Typography variant="body2" color="text.secondary" className="mt-1">
                  Add a new insurance to the system
                </Typography>
              </Box>
            </Box>
          </DialogTitle>

          <DialogContent sx={{ mt: 2 }}>
            <Box display="grid" gap={3}>
              <TextField
                fullWidth
                name="insuranceName"
                label="Insurance Name"
                value={formik.values.insuranceName}
                onChange={formik.handleChange}
                error={formik.touched.insuranceName && Boolean(formik.errors.insuranceName)}
                helperText={formik.touched.insuranceName && formik.errors.insuranceName}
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
              {loading ? <CircularProgress size={24} /> : 'Create Insurance'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>     
      <Dialog
        open={showForceDialog}
        onClose={() => setShowForceDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ className: 'rounded-lg' }}
      >
        <DialogTitle className="bg-gray-50 px-6 py-4">
          <Typography variant="h6" className="font-semibold" sx={{
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', }}>
            Duplicate Detected
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography>
            A similar insurance already exists.
          </Typography>
          <Typography sx={{color:'red', mt:2}}>
            Do you want to proceed and force create a new one?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowForceDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleForceCreate} variant="contained" color="primary">
            Force Create
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

CreateInsurance.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default CreateInsurance;
