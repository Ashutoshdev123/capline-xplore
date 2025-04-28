/* eslint-disable no-lonely-if */
/* eslint-disable no-plusplus */
/* eslint-disable react/self-closing-comp */
/* eslint-disable react/no-unescaped-entities */
import * as Yup from 'yup';
import { useState } from 'react';
import styled from '@emotion/styled';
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
  keyframes,
  Typography,
  IconButton,
  InputAdornment,
} from '@mui/material';

import { bgGradient } from 'src/theme/css';
import { AUTH_API_ROUTES } from 'src/services/auth/constants';

// import Logo from 'src/components/logo';
import Iconify from 'src/components/iconify';

import { AUTH_ACTIONS } from '../../redux/auth/actions';

// Validation schema defined outside component to prevent recreation
const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Please enter a valid email address').required('Email is required'),
  password: Yup.string()
    .min(4, 'Password must be at least 4 characters')
    .required('Password is required'),
});

const glow = keyframes`
0% {
  box-shadow: 0 0 5px rgba(88, 199, 250, 0.5), 0 0 10px rgba(88, 199, 250, 0.5), 0 0 15px rgba(88, 199, 250, 0.5);
}
50% {
  box-shadow: 0 0 20px rgba(88, 199, 250, 1), 0 0 30px rgba(88, 199, 250, 1), 0 0 40px rgba(88, 199, 250, 1);
}
100% {
  box-shadow: 0 0 5px rgba(88, 199, 250, 0.5), 0 0 10px rgba(88, 199, 250, 0.5), 0 0 15px rgba(88, 199, 250, 0.5);
}
`;

const GlowingCard = styled(Card)(() => ({
  animation: `${glow} 5s infinite`,
}));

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

  // useEffect(() => {
  //   const container = document.getElementById('snow-container');
  //   const snowBuildUpCanvas = document.getElementById('snow-build-up');
  //   const ctx = snowBuildUpCanvas.getContext('2d');
  //   const snowflakes = [];

  //   snowBuildUpCanvas.width = container.offsetWidth;
  //   snowBuildUpCanvas.height = container.offsetHeight;

  //   const snowLevels = new Array(snowBuildUpCanvas.width).fill(0);
  //   const maxSnowDepth = 80;

  //   const snowflakeCharacters = ['❄', '*', '❉', '❃', '❅'];

  //   let snowflakeCounter = 0;
  //   let snowflakeCreationRate;
  //   let isMelting = false;

  //   if (window.innerWidth > 768) {
  //     snowflakeCreationRate = 7;
  //   } else {
  //     snowflakeCreationRate = 8;
  //   }

  //   let lastFrameTime = performance.now();

  //   function createSnowflake() {
  //     const snowflake = {
  //       x: Math.random() * snowBuildUpCanvas.width,
  //       y: -10,
  //       size: Math.random() * 20 + 10,
  //       speed: Math.random() * 1 + 1.5,
  //       opacity: 1,
  //       character: snowflakeCharacters[Math.floor(Math.random() * snowflakeCharacters.length)],
  //     };
  //     snowflakes.push(snowflake);
  //   }

  //   function smoothAccumulation() {
  //     for (let i = 1; i < snowLevels.length - 1; i++) {
  //       snowLevels[i] = (snowLevels[i - 1] + snowLevels[i] + snowLevels[i + 1]) / 3;
  //     }
  //   }

  //   function drawSnowflakes(deltaTime) {
  //     ctx.clearRect(0, 0, snowBuildUpCanvas.width, snowBuildUpCanvas.height);

  //     ctx.fillStyle = 'white';
  //     for (let x = 0; x < snowLevels.length; x++) {
  //       ctx.fillRect(x, snowBuildUpCanvas.height - snowLevels[x], 1, snowLevels[x]);
  //     }

  //     ctx.fillStyle = 'white';
  //     snowflakes.forEach((snowflake, index) => {
  //       ctx.globalAlpha = snowflake.opacity;
  //       ctx.font = `${snowflake.size}px sans-serif`;
  //       ctx.fillText(snowflake.character, snowflake.x, snowflake.y);
  //       ctx.globalAlpha = 1;

  //       if (!isMelting) {
  //         snowflake.y += snowflake.speed * deltaTime * 60;
  //       } else {
  //         snowflake.speed *= 0.98;
  //         snowflake.opacity *= 0.98;
  //       }

  //       if (
  //         snowflake.y + snowflake.size / 2 >=
  //         snowBuildUpCanvas.height - snowLevels[Math.floor(snowflake.x)]
  //       ) {
  //         if (!isMelting) {
  //           const snowflakeX = Math.floor(snowflake.x);
  //           const snowflakeSize = snowflake.size / 2;

  //           const accumulationWidth = Math.ceil(snowflakeSize * 2);
  //           for (let i = -accumulationWidth; i <= accumulationWidth; i++) {
  //             const xIndex = Math.min(Math.max(snowflakeX + i, 0), snowLevels.length - 1);
  //             const distance = Math.abs(i);
  //             const falloff = Math.exp(-distance / 5);

  //             if (snowLevels[xIndex] < maxSnowDepth) {
  //               snowLevels[xIndex] += (snowflake.size / 4) * falloff;
  //             }
  //           }

  //           snowflakes.splice(index, 1);
  //         }
  //       }
  //     });

  //     smoothAccumulation();
  //   }

  //   function meltSnow() {
  //     let allMelted = true;
  //     for (let i = 0; i < snowLevels.length; i++) {
  //       if (snowLevels[i] > 0) {
  //         const meltRate = Math.random() * 0.3 + 0.1;
  //         snowLevels[i] -= meltRate;
  //         if (snowLevels[i] < 0) snowLevels[i] = 0;
  //         allMelted = false;
  //       }
  //     }

  //     for (let i = 0; i < snowLevels.length; i++) {
  //       if (i > 0 && i < snowLevels.length - 1) {
  //         const leftNeighbor = snowLevels[i - 1];
  //         const rightNeighbor = snowLevels[i + 1];
  //         const average = (leftNeighbor + rightNeighbor) / 2;
  //         const adjustment = (average - snowLevels[i]) * 0.2;
  //         snowLevels[i] += adjustment;
  //       }
  //     }

  //     return allMelted;
  //   }

  //   function checkFullSnow() {
  //     return snowLevels.every((level) => level >= maxSnowDepth);
  //   }

  //   function animate() {
  //     const currentTime = performance.now();
  //     const deltaTime = Math.min((currentTime - lastFrameTime) / 1000, 0.016);
  //     lastFrameTime = currentTime;

  //     if (!isMelting) {
  //       if (checkFullSnow()) {
  //         isMelting = true;
  //       } else if (snowflakeCounter % snowflakeCreationRate === 0) {
  //         createSnowflake();
  //       }
  //       snowflakeCounter++;
  //     } else {
  //       if (meltSnow()) {
  //         snowflakes.length = 0;
  //         snowLevels.fill(0);
  //         isMelting = false;
  //       }
  //     }

  //     drawSnowflakes(deltaTime);
  //     requestAnimationFrame(animate);
  //   }

  //   animate();
  // }, []);

  return (
    <Container maxWidth={false} disableGutters sx={{ overflow: 'hidden' }}>
      {/* <div
        id="snow-container"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 1,
        }}
      >
        <canvas
          id="snow-build-up"
          style={{
            position: 'absolute',
            bottom: 0,
            width: '100%',
            height: '100%',
            zIndex: 1,
          }}
        ></canvas>
      </div> */}

      <Box
        sx={{
          ...bgGradient({
            color: alpha('#000', 0.6),
            imgUrl: '/assets/background/background_1.jpg',
          }),
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="sm">
          <Stack spacing={4} justifyContent="center" alignItems="center" height="100vh">
            <GlowingCard
              sx={{
                width: '100%',
                borderRadius: 2,
                background: theme.palette.background.paper,
                backdropFilter: 'blur(8px)',
                boxShadow: theme.customShadows?.card || 'none',
              }}
            >
              <Card
                elevation={24}
                sx={{
                  p: 4,
                  paddingBottom: 6,
                  width: '100%',
                  borderRadius: 2,
                  background: theme.palette.background.paper,
                  backdropFilter: 'blur(8px)',
                  boxShadow: theme.customShadows?.card || 'none',
                  overflow: 'hidden'
                }}
              >
                <Stack spacing={1} alignItems="center">
                  {/* <Logo sx={{ width: 50, height: 50 }} /> */}
                  <Box component='img' src='../../../assets/background/PNG-03.png' sx={{ width: 50, height: 50 }} />

                  <Stack spacing={1} alignItems="center">
                    <Typography variant="h4" fontWeight="bold">
                      Welcome Back
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontSize={22}>
                      Capline Xplore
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
                          color={theme.palette.mode === 'light' ? 'inherit' : undefined}
                          sx={{
                            ...(theme.palette.mode === 'dark' && {
                              bgcolor: alpha(theme.palette.primary.main, 0.8),
                              color: '#fff',
                              '&:hover': {
                                bgcolor: alpha(theme.palette.primary.dark, 0.9),
                              },
                            }),
                          }}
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
            </GlowingCard>
          </Stack>
        </Container>
      </Box>
    </Container>
  );
}
