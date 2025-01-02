/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import AdjustIcon from '@mui/icons-material/Adjust';
import PersonIcon from '@mui/icons-material/Person';
import {
  Box,
  Stack,
  Dialog,
  Button,
  Divider,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  CircularProgress,
} from '@mui/material';

import { TEAM_ACTIONS } from 'src/redux/team/action';

const validationSchema = Yup.object({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name should be at least 2 characters')
    .max(50, 'Name should not exceed 50 characters'),
description: Yup.string()
  .required('Description is required')
  .min(10, 'Description should be at least 10 characters'),
});

const CreateTeam = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const cb = () => {
    refetch();  
    setLoading(false);  
    onClose();  
  };
  

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      dispatch({
        type: TEAM_ACTIONS.CREATE_TEAM,
        payload: {
          body: values,
          cb,  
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
      PaperProps={{
        className: 'rounded-lg',
      }}
    >
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle className="bg-gray-50 px-6 py-4">
          <Box className="flex justify-between items-center">
            <Box>
              <Typography variant="h6" className="font-semibold">
                Create New Team
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-1">
                Add a new Team to the system
              </Typography>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={3} padding={2}>
            <TextField
              fullWidth
              name="name"
              label="Team Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon className="text-gray-400" />
                  </InputAdornment>
                ),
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
              name="description"
              label="Description"
              value={formik.values.description}
              onChange={formik.handleChange}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AdjustIcon className="text-gray-400" />
                  </InputAdornment>
                ),
                sx: {
                  padding: '4px 8px',
                  '& input': {
                    padding: '8px 12px',
                  },
                },
              }}
            />
          </Stack>
        </DialogContent>

        <Divider />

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
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Team'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateTeam;
