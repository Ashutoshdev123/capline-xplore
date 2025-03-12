/* eslint-disable no-plusplus */
/* eslint-disable no-unused-vars */

import styled from '@emotion/styled';
import { useDispatch } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import { LoadingButton } from '@mui/lab';
import { Box, Card, Stack, alpha, Alert, keyframes, Container, Typography } from '@mui/material';

import { bgGradient } from 'src/theme/css';
import { AUTH_API_ROUTES } from 'src/services/auth/constants';

import Logo from 'src/components/logo';
import Iconify from 'src/components/iconify';

// Holi colors
const holiColors = [
  '#FF5F5F', // Red
  '#FF9E5F', // Orange
  '#FFDE59', // Yellow
  '#88FF59', // Green
  '#59FFF5', // Cyan
  '#5F9EFF', // Blue
  '#D459FF', // Purple
  '#FF59B7', // Pink
];

// Particle types
const particleTypes = [
  { shape: 'square', size: [5, 15] },
  { shape: 'circle', size: [20, 40] },
];

const glowAnimation = keyframes`
  0% {
    box-shadow: 0 0 25px rgba(255, 89, 183, 0.6);
  }
  50% {
    box-shadow: 0 0 60px rgba(255, 89, 183, 0.9);
  }
  100% {
    box-shadow: 0 0 25px rgba(255, 89, 183, 0.6);
  }
`;

const GlowingCard = styled(Card)(() => ({
  animation: `${glowAnimation} 5s infinite`,
}));

// Particle component with animation
const floatAnimation = keyframes`
  0% {
    transform: translate(0, 0) rotate(0deg);
  }
  25% {
    transform: translate(10px, -10px) rotate(5deg);
  }
  50% {
    transform: translate(-5px, -20px) rotate(-5deg);
  }
  75% {
    transform: translate(-10px, -10px) rotate(5deg);
  }
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
`;

const Particle = styled(Box)(({ color, size, shape }) => ({
  position: 'absolute',
  width: size,
  height: size,
  backgroundColor: color,
  borderRadius: shape === 'circle' ? '50%' : '2px',
  opacity: shape === 'circle' ? 0.6 : 0.8,
  animation: `${floatAnimation} ${3 + Math.random() * 4}s infinite ease-in-out`,
  filter: 'blur(1px)',
}));

export default function TemporaryLoginView() {
  const dispatch = useDispatch();
  const [particles, setParticles] = useState([]);

  // Generate particles
  const generateParticles = useCallback(() => {
    const newParticles = [];
    const numParticles = 50;

    for (let i = 0; i < numParticles; i++) {
      const particleType = particleTypes[Math.random() > 0.8 ? 1 : 0];
      const size =
        Math.random() * (particleType.size[1] - particleType.size[0]) + particleType.size[0];

      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size,
        color: holiColors[Math.floor(Math.random() * holiColors.length)],
        shape: particleType.shape,
        delay: Math.random() * 5,
      });
    }

    setParticles(newParticles);
  }, []);

  useEffect(() => {
    generateParticles();
  }, [generateParticles]);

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
          height: '100vh',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Particles */}
        {particles.map((particle) => (
          <Particle
            key={particle.id}
            color={particle.color}
            size={particle.size}
            shape={particle.shape}
            sx={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}

        <Container maxWidth="sm">
          <Stack spacing={4} justifyContent="center" alignItems="center" minHeight="100vh" py={4}>
            <GlowingCard
              sx={{
                width: '100%',
                borderRadius: 2,
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(8px)',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <Card
                elevation={24}
                sx={{
                  p: 4,
                  paddingBottom: 8,
                  width: '100%',
                  borderRadius: 2,
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Stack spacing={3} alignItems="center">
                  <Logo sx={{ width: 50, height: 50 }} />

                  <Stack spacing={1} alignItems="center">
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      sx={{
                        background: 'linear-gradient(90deg, #FF59B7, #88FF59)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textAlign: 'center',
                      }}
                    >
                      Welcome Back!
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontSize={22}>
                      Capline Xplore
                    </Typography>
                  </Stack>

                  <Alert
                    severity="info"
                    sx={{
                      width: '100%',
                      backgroundColor: 'rgba(229, 246, 253, 0.8)',
                    }}
                  >
                    Due to technical maintenance, email/password login is temporarily disabled.
                    Please use Google Sign-In to access your account.
                  </Alert>

                  <LoadingButton
                    fullWidth
                    size="large"
                    variant="contained"
                    onClick={handleGoogleLogin}
                    sx={{
                      mt: 2,
                      background: 'linear-gradient(45deg, #FF59B7 30%, #FF5F5F 90%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #FF5F5F 30%, #FF59B7 90%)',
                      },
                    }}
                    startIcon={<Iconify icon="flat-color-icons:google" width={24} />}
                  >
                    Continue with Google
                  </LoadingButton>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    textAlign="center"
                    sx={{ mt: 2 }}
                  >
                    We apologize for any inconvenience. Regular login will be restored soon.
                  </Typography>
                </Stack>
              </Card>
            </GlowingCard>
          </Stack>
        </Container>
      </Box>
    </Container>
  );
}
