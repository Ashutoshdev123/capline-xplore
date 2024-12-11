/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

import { Email } from '@mui/icons-material';
import {
  Box,
  Paper,
  alpha,
  Button,
  Container,
  TextField,
  Typography,
  InputAdornment,
  CircularProgress,
} from '@mui/material';

import { bgGradient } from 'src/theme/css';
import { AUTH_ACTIONS } from 'src/redux/auth/actions';

const emailSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required')
    .test('domain', 'Email must be from caplineservices.com or smilepoint.us', (value) => {
      if (!value) return false;
      const domain = value.split('@')[1];
      return domain === 'caplineservices.com' || domain === 'smilepoint.us';
    }),
});

// Custom styled TextField component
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

const ForgotPasswordView = () => {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);

  const handleForgotPassword = async (values, { setSubmitting }) => {
    try {
      setLoading(true); // Set loading state to true before dispatch
      console.log(values);
      dispatch({
        type: AUTH_ACTIONS.FORGOT_PASSWORD,
        payload: {
          cb: () => {
            setLoading(false); // Set loading to false in callback
            setSubmitting(false); // Also reset Formik's submitting state
          },
          body: values,
        },
      });
    } catch (error) {
      console.error('Error:', error);
      setLoading(false); // Make sure to set loading to false if there's an error
      setSubmitting(false);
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
              Forgot Password
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Don't worry, we'll help you recover your password
            </Typography>
          </Box>

          <Formik
            initialValues={{ email: '' }}
            validationSchema={emailSchema}
            onSubmit={handleForgotPassword}
          >
            {({ errors, touched, handleChange, handleBlur }) => (
              <Form>
                <CustomTextField
                  name="email"
                  label="Email"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && Boolean(errors.email)}
                  helperText={touched.email && errors.email}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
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
                  {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Send Reset Link'}
                </Button>
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Box>
  );
};

export default ForgotPasswordView;
