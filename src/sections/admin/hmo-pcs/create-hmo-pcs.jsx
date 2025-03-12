/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Link,
  Stack,
  Button,
  Dialog,
  Switch,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogActions,
  DialogContent,
  CircularProgress,
  FormControlLabel,
} from '@mui/material';

import { HMO_PCS_ACTIONS } from 'src/redux/hmo-pcs/action';
import { HMO_INSURANCE_ACTIONS } from 'src/redux/hmo-insurance/action';

const validationSchema = Yup.object({
  pcsName: Yup.string()
    .required('PCS name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
  pcsId: Yup.number().required('PCS ID is required'),
  coverageBook: Yup.string().required('Coverage Book is required'),
  insuranceId: Yup.string().required('Insurance is required'),
});

const CreateHmoPcs = ({ open, onClose, refetch }) => {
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
      pcsId: '',
      coverageBook: '',
      insuranceId: '',
      status: 1,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: HMO_PCS_ACTIONS.CREATE_HMO_PCS,
        payload: {
          body: values,
          onSuccess: () => {
            setLoading(false);
            refetch();
            onClose();
          },
          onFailure: () => setLoading(false),
        },
      });
    },
  });

  const sheetUrl = 'https://docs.google.com/spreadsheets/d/1_c2rtrirod1cp5RhFCiV1E6po7GDWuX31eanUfC0K_E/edit?gid=825640733#gid=825640733';

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle>Create New PCS</DialogTitle>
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
              name="pcsId"
              label="PCS ID"
              type="number"
              value={formik.values.pcsId}
              onChange={formik.handleChange}
              error={formik.touched.pcsId && Boolean(formik.errors.pcsId)}
              helperText={
                (formik.touched.pcsId && formik.errors.pcsId) || 
                <span>Please refer to this <Link href={sheetUrl} target="_blank" rel="noopener"  sx={{ textDecoration: 'none' }}>sheet</Link> for PCS ID</span>
              }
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
                  onChange={(e) => formik.setFieldValue('status', e.target.checked ? 1 : 0)}
                />
              }
              label={formik.values.status === 1 ? 'Active' : 'Inactive'}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={24} /> : 'Create'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};


CreateHmoPcs.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default CreateHmoPcs;