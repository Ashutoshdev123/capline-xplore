/* eslint-disable react/self-closing-comp */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';

import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

import { USER_ACTIONS } from 'src/redux/user/action';

import Iconify from 'src/components/iconify';

const validationSchema = Yup.object({
  newPassword: Yup.string()
    .required('New password is required')
    .min(8, 'Password must be at least 8 characters long')
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&#^-_]/,
      'Password must contain at least one letter, one number, and one special character'
    ),
});



function UsertTaskmMenu({ onClose, refetch, user }) {
  const [loading, setLoading] = useState(false);  
  const [popoverAnchor, setPopoverAnchor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false); 
  const [showPassword, setShowPassword] = useState(false); 

  const dispatch = useDispatch();

  const handleResetPassword = async () => {
    if (!user || !user.id) {
      console.error('Error: User data is missing or incomplete.');
      return;
    }
  
    setLoading(true);
    const body = { id: user.id };
  
    try {
      await dispatch({
        type: USER_ACTIONS.RESET_PASSWORD,
        payload: {
          body,
          cb: () => {
            setLoading(false);
            setResetSuccess(true);  
            refetch();  
          },
        },
      });
    } catch (error) {
      setLoading(false);
      console.error("Error resetting password:", error);  
    }
  };

  const handleOpenMenu = (event) => {
    setPopoverAnchor(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setPopoverAnchor(null);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
    handleCloseMenu();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setResetSuccess(false); 

  };

  const formik = useFormik({
  initialValues: {
    password: '',
  },
  validationSchema,
  onSubmit: (values) => {
    if (!user || !user.id) {
      console.error('Error: User data is missing or incomplete.');
      return;
    }
    
    setLoading(true); 
    const body = { password:values.newPassword, id: user.id };
    dispatch({
      type: USER_ACTIONS.UPDATE_PASSWORD,
      payload: {
        body,
        cb: () => {
          setLoading(false); 
          setIsModalOpen(false); 
          refetch();  
          formik.setFieldValue('newPassword', "");
        },
      },
    });
  },
});


  useEffect(() => {
    if (user && user.newPassword) {
      formik.setFieldValue('newPassword', user.newPassword);
    }
  }, [user]);

  return (
    <Stack direction="row" alignItems="center">
      <IconButton
        color={popoverAnchor ? 'inherit' : 'default'}
        onClick={handleOpenMenu}
      >
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>

      <Popover
        open={Boolean(popoverAnchor)}
        anchorEl={popoverAnchor}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={handleOpenModal}>
          Update Password
        </MenuItem>
        <MenuItem
        onClick={handleResetPassword}
      >
        Reset Password
      </MenuItem>
      </Popover>

      <Dialog
        open={isModalOpen}
        onClose={handleCloseModal}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Update Password</DialogTitle>
        <DialogContent sx={{ padding: 4 }}>
          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              label="New Password"
              type={showPassword ? 'text' : 'password'} // Toggle password visibility
              name="newPassword"
              value={formik.values.newPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.newPassword && Boolean(formik.errors.newPassword)}
              helperText={formik.touched.newPassword && formik.errors.newPassword}
              margin="normal"
              InputProps={{
                endAdornment: (
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)} // Toggle visibility
                    edge="end"
                  >
                    <Iconify icon={showPassword ? 'eva:eye-off-fill' : 'eva:eye-fill'} />
                  </IconButton>
                ),
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>Cancel</Button>
          <Button
            onClick={formik.submitForm}
            variant="contained"
            disabled={loading}  
          >
            {loading ? 'Updating...' : 'Submit'}
          </Button>
        </DialogActions>
      </Dialog>
      {resetSuccess && (
      <div style={{ marginTop: '20px', color: 'green' }}>
      </div>
    )}
    </Stack>
  );
}

UsertTaskmMenu.propTypes = {
  onClose: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
  user: PropTypes.object.isRequired,
};

export default UsertTaskmMenu;
