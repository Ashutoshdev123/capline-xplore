/* eslint-disable react/no-unescaped-entities */
import * as Yup from 'yup';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';
import { Form, useFormik, FormikProvider } from 'formik';

import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material/styles';
import {
  Box,
  Card,
  Link,
  Stack,
  alpha,
  Divider,
  TextField,
  Container,
  Typography,
  IconButton,
  InputAdornment,
} from '@mui/material';

import { bgGradient } from 'src/theme/css';
import { AUTH_API_ROUTES } from 'src/services/auth/constants';

import Logo from 'src/components/logo';
import Iconify from 'src/components/iconify';

import { AUTH_ACTIONS } from '../../redux/auth/actions';

// Validation schema defined outside component to prevent recreation
const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Please enter a valid email address').required('Email is required'),
  password: Yup.string()
    .min(4, 'Password must be at least 4 characters')
    .required('Password is required'),
});

export default function LoginView() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: LoginSchema,
    onSubmit: (values, { setSubmitting }) => {
      dispatch({
        type: AUTH_ACTIONS.LOGIN,
        payload: {
          body: {
            username: values.email,
            password: values.password,
          },
        },
      });
      setSubmitting(false);
    },
  });

  const { errors, touched, isSubmitting, handleSubmit, getFieldProps } = formik;

  const handleGoogleLogin = () => {
    window.open(`${import.meta.env.VITE_APP_BASE_URL}${AUTH_API_ROUTES.GOOGLE_LOGIN}`, '_self');
  };

  return (
    <Container maxWidth={false} disableGutters>
      <Box
        sx={{
          ...bgGradient({
            color: alpha('#000', 0.6),
            imgUrl: '/assets/background/background_1.jpg',
          }),
          height: 1,
        }}
      >
        <Container maxWidth="sm">
          <Stack spacing={4} justifyContent="center" alignItems="center" minHeight="100vh" py={4}>
            <Card
              elevation={24}
              sx={{
                p: 4,
                paddingBottom: 8,
                width: '100%',
                borderRadius: 2,
                background: theme.palette.background.paper,
                backdropFilter: 'blur(8px)',
                boxShadow: theme.customShadows?.card || 'none',
              }}
            >
              <Stack spacing={3} alignItems="center">
                <Logo sx={{ width: 48, height: 48 }} />

                <Stack spacing={1} alignItems="center">
                  <Typography variant="h4" fontWeight="bold">
                    Welcome Back
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontSize={22}>
                    Patient Details Dashboard
                  </Typography>
                </Stack>

                <FormikProvider value={formik}>
                  <Form
                    autoComplete="off"
                    noValidate
                    onSubmit={handleSubmit}
                    style={{ width: '100%' }}
                  >
                    <Stack spacing={3}>
                      <TextField
                        fullWidth
                        autoComplete="username"
                        type="email"
                        label="Email address"
                        {...getFieldProps('email')}
                        error={Boolean(touched.email && errors.email)}
                        helperText={touched.email && errors.email}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Iconify icon="eva:email-outline" width={24} />
                            </InputAdornment>
                          ),
                        }}
                      />

                      <TextField
                        fullWidth
                        autoComplete="current-password"
                        type={showPassword ? 'text' : 'password'}
                        label="Password"
                        {...getFieldProps('password')}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Iconify icon="eva:lock-outline" width={24} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                <Iconify
                                  icon={showPassword ? 'eva:eye-fill' : 'eva:eye-off-fill'}
                                />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        error={Boolean(touched.password && errors.password)}
                        helperText={touched.password && errors.password}
                      />

                      <Box sx={{ width: '100%', textAlign: 'right' }}>
                        <Link
                          component={RouterLink}
                          to="/forgot-password"
                          variant="subtitle2"
                          underline="hover"
                          sx={{
                            color: 'primary.main',
                            transition: 'color 0.2s',
                            '&:hover': {
                              color: 'primary.dark',
                            },
                          }}
                        >
                          Forgot password?
                        </Link>
                      </Box>

                      <LoadingButton
                        fullWidth
                        size="large"
                        type="submit"
                        variant="contained"
                        loading={isSubmitting}
                        color="inherit"
                      >
                        Sign In
                      </LoadingButton>

                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="center"
                        spacing={2}
                      >
                        <Divider
                          color="inherit"
                          sx={{ background: '#BCCCDC', width: '40%' }}
                          flex={1}
                        />
                        <Typography variant="body2" color="text.secondary">
                          OR
                        </Typography>
                        <Divider
                          color="inherit"
                          sx={{ background: '#BCCCDC', width: '40%' }}
                          flex={1}
                        />
                      </Stack>

                      <LoadingButton
                        fullWidth
                        size="large"
                        variant="outlined"
                        onClick={handleGoogleLogin}
                        startIcon={<Iconify icon="flat-color-icons:google" />}
                        sx={{
                          borderColor: theme.palette.grey[500_32],
                          '&:hover': {
                            bgcolor: theme.palette.grey[500_8],
                          },
                        }}
                      >
                        Continue with Google
                      </LoadingButton>
                    </Stack>
                  </Form>
                </FormikProvider>
              </Stack>
            </Card>
          </Stack>
        </Container>
      </Box>
    </Container>
  );
}
