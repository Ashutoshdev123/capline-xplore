import * as Yup from 'yup';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AdjustIcon from '@mui/icons-material/Adjust';
import PersonIcon from '@mui/icons-material/Person';
import { Menu, Stack, Dialog, Button, Divider, MenuItem, TextField, Typography, DialogTitle, ListItemText, ListItemIcon, DialogActions, DialogContent, InputAdornment, CircularProgress, DialogContentText } from '@mui/material';

import { TEAM_ACTIONS } from 'src/redux/team/action';

const validationSchema = Yup.object({
  name: Yup.string().required('Name is required').min(2, 'Name should be at least 2 characters').max(50, 'Name should not exceed 50 characters'),
  description: Yup.string().required('Description is required').min(10, 'Description should be at least 10 characters'),
});

const TeamTaskMenu = ({ anchorEl, onClose, team, refetch }) => {
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const dispatch = useDispatch();
  
  const formik = useFormik({
    initialValues: {
      name: team?.name || '',
      description: team?.description || '',
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true); 
      dispatch({
        type: TEAM_ACTIONS.UPDATE_TEAM,
        payload: {
          body: { ...values, id: team.id },
          cb: () => {
            setLoading(false); 
            setEditModalOpen(false); 
            refetch();
          },
        },
      });
    },
  });

  const handleEdit = () => {
    setEditModalOpen(true);
    onClose();
  };

  const handleDelete = () => {
    setDeleteModalOpen(true);
    onClose();
  };

  const confirmDelete = () => {
    setLoading(true);
    dispatch({
      type: TEAM_ACTIONS.DELETE_TEAM,
      payload: {
        queryParams: {id: team.id},
        cb: () => {
          setLoading(false);
          setDeleteModalOpen(false);
          refetch();
        },
      },
    });
  };

  return (
    <>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={onClose}>
        <MenuItem onClick={handleEdit}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" sx={{ color: 'error.main' }} />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      <Dialog open={isEditModalOpen} onClose={() => setEditModalOpen(false)} maxWidth="sm" fullWidth>
        <form onSubmit={formik.handleSubmit}>
          <DialogTitle>
            <Typography variant="h6">Update Team</Typography>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} padding={2}>
              {/* Name Field */}
              <TextField
                fullWidth
                name="name"
                label="Name"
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
                }}
                multiline
                rows={1}
              />
            </Stack>
          </DialogContent>

          <Divider />
          <DialogActions>
            <Button onClick={() => setEditModalOpen(false)} variant="outlined" className="normal-case">
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              className="normal-case bg-blue-600 hover:bg-blue-700"
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Update Changes'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog open={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6">Delete Team</Typography>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete the team `{team?.name}`? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteModalOpen(false)} variant="outlined" className="normal-case">
            Cancel
          </Button>
          <Button
            onClick={confirmDelete}
            variant="contained"
            color="error"
            className="normal-case bg-red-600 hover:bg-red-700"
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

TeamTaskMenu.propTypes = {
  anchorEl: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  team: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  refetch: PropTypes.func.isRequired,
};

export default TeamTaskMenu;
