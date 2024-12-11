/* eslint-disable no-nested-ternary */
/* eslint-disable no-unused-vars */
/* eslint-disable consistent-return */
import store from 'store';
/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

import { Key, Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import {
  Box,
  Paper,
  alpha,
  Button,
  Container,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
  CircularProgress,
} from '@mui/material';

import { bgGradient } from 'src/theme/css';
import { AUTH_ACTIONS } from 'src/redux/auth/actions';

const resetPasswordSchema = Yup.object().shape({
  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[^\w]/, 'Password must contain at least one symbol'),
  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password'), null], 'Passwords must match'),
  otp: Yup.string()
    .required('OTP is required')
    .matches(/^[0-9]{6}$/, 'OTP must be 6 digits'),
});

const CustomTextField = ({ InputProps, ...props }) => (
  <TextField
    {...props}
    variant="outlined"
    fullWidth
    InputProps={{
      ...InputProps,
      sx: {
        bgcolor: 'background.paper',
        borderRadius: 2,
        '& fieldset': {
          borderWidth: '1px',
          borderColor: 'divider',
        },
        '&:hover fieldset': {
          borderColor: 'primary.main',
        },
        '&.Mui-focused fieldset': {
          borderWidth: '2px',
        },
      },
    }}
    sx={{
      mb: 3,
      '& label.Mui-focused': {
        color: 'primary.main',
      },
    }}
  />
);

const ResetPasswordView = () => {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(60);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [isResendLoading, setResendLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer, navigate]);

  const handleResetPassword = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      dispatch({
        type: AUTH_ACTIONS.RESET_PASSWORD,
        payload: {
          onSuccess: () => {
            setLoading(false);
            setSubmitting(false);
          },
          body: { ...values, email: store.get('email') },
        },
      });
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
      setSubmitting(false);
    }
  };

  const handleResendOTP = async () => {
    setResendLoading(true);
    const onSuccess = () => {
      setResendLoading(false);
      setTimer(60);
    };

    try {
      dispatch({
        type: AUTH_ACTIONS.RESEND_OTP,
        payload: {
          onSuccess,
          onFailuer: () => {
            setResendLoading(false);
          },
          body: { email: store.get('email') },
        },
      });
    } catch (error) {
      console.error('Error:', error);
      setResendLoading(false);
    }
  };

  return (
    <Box
      sx={{
        ...bgGradient({
          color: alpha('#000', 0.7),
          imgUrl: '/assets/background/background_1.jpg',
        }),
        height: 1,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={24}
          sx={{
            p: 4,
            borderRadius: 4,
            backgroundColor: alpha('#ffffff', 0.95),
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(45deg, #6B46C1, #2563EB)',
                backgroundClip: 'text',
                color: 'transparent',
                mb: 1,
              }}
            >
              Reset Password
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Please enter the OTP sent to your email and your new password
            </Typography>
          </Box>

          <Formik
            initialValues={{ password: '', confirmPassword: '', otp: '' }}
            validationSchema={resetPasswordSchema}
            onSubmit={handleResetPassword}
          >
            {({ errors, touched, handleChange, handleBlur }) => (
              <Form>
                <CustomTextField
                  name="otp"
                  label="Enter OTP"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.otp && Boolean(errors.otp)}
                  helperText={touched.otp && errors.otp}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Key color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                <CustomTextField
                  name="password"
                  label="New Password"
                  type={showPassword ? 'text' : 'password'}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.password && Boolean(errors.password)}
                  helperText={touched.password && errors.password}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <CustomTextField
                  name="confirmPassword"
                  label="Confirm Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                  helperText={touched.confirmPassword && errors.confirmPassword}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          edge="end"
                        >
                          {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    disabled={isLoading}
                    sx={{
                      py: 2,
                      borderRadius: 2,
                      background: 'linear-gradient(45deg, #6B46C1, #2563EB)',
                      boxShadow: '0 4px 15px rgba(37, 99, 235, 0.2)',
                      transition: 'transform 0.2s',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 6px 20px rgba(37, 99, 235, 0.3)',
                      },
                    }}
                  >
                    {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Reset Password'}
                  </Button>
                  <Button
                    variant="outlined"
                    disabled={timer > 0 || isResendLoading}
                    onClick={handleResendOTP}
                    sx={{
                      py: 2,
                      borderRadius: 2,
                      minWidth: '120px',
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      '&:hover': {
                        borderColor: 'primary.dark',
                        backgroundColor: alpha('#6B46C1', 0.04),
                      },
                    }}
                  >
                    {isResendLoading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : timer > 0 ? (
                      `${timer}s`
                    ) : (
                      'Resend OTP'
                    )}
                  </Button>
                </Box>
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Box>
  );
};

export default ResetPasswordView;
