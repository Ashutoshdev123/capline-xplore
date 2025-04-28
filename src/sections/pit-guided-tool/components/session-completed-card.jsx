/* eslint-disable consistent-return */
/* eslint-disable no-plusplus */
/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';

import PersonIcon from '@mui/icons-material/Person';
import CancelIcon from '@mui/icons-material/Cancel';
import { styled, keyframes } from '@mui/material/styles';
import EventNoteIcon from '@mui/icons-material/EventNote';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import {
  Box,
  Card,
  Chip,
  Zoom,
  Paper,
  Button,
  Avatar,
  Divider,
  Typography,
  CardContent,
  CardActions,
} from '@mui/material';

// Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.4);
  }
  70% {
    transform: scale(1.05);
    box-shadow: 0 0 0 10px rgba(76, 175, 80, 0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(76, 175, 80, 0);
  }
`;

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-8px);
  }
  100% {
    transform: translateY(0px);
  }
`;

// Styled components
const StyledCard = styled(Card)(({ theme, isAborted }) => ({
  minHeight: 400,
  borderRadius: 16,
  boxShadow: '0 12px 24px rgba(0, 0, 0, 0.08), 0 8px 16px rgba(0, 0, 0, 0.06)',
  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  overflow: 'hidden',
  position: 'relative',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.12), 0 12px 20px rgba(0, 0, 0, 0.08)',
  },
  '&:after': {
    content: '""',
    position: 'absolute',
    top: -90,
    left: -40,
    right: -40,
    height: 220,
    background: isAborted
      ? `radial-gradient(circle, ${theme.palette.error.light}55 0%, transparent 70%)`
      : `radial-gradient(circle, ${theme.palette.success.light}55 0%, transparent 70%)`,
    zIndex: 0,
    borderRadius: '50%',
  },
}));

const SuccessIcon = styled(CheckCircleOutlineIcon)(({ theme }) => ({
  fontSize: 84,
  color: theme.palette.success.main,
  animation: `${pulse} 2s infinite`,
  filter: 'drop-shadow(0 4px 8px rgba(76, 175, 80, 0.5))',
}));

const AbortIcon = styled(ErrorOutlineIcon)(({ theme }) => ({
  fontSize: 84,
  color: theme.palette.error.main,
  animation: `${pulse} 2s infinite`,
  filter: 'drop-shadow(0 4px 8px rgba(211, 47, 47, 0.5))',
}));

const AnimatedContent = styled(Box)(({ theme, delay = 0 }) => ({
  animation: `${fadeInUp} 0.6s ${delay}s both`,
}));

const SummaryPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.06)',
  position: 'relative',
  zIndex: 1,
  marginTop: theme.spacing(3),
  border: `1px solid ${theme.palette.divider}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.1)',
    transform: 'translateY(-4px)',
  },
}));

const AbortReasonPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.spacing(2),
  backgroundColor: `${theme.palette.error.light}20`,
  position: 'relative',
  zIndex: 1,
  marginTop: theme.spacing(2),
  borderLeft: `4px solid ${theme.palette.error.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.08)',
  },
}));

const NewSessionButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.5, 4),
  borderRadius: theme.spacing(3),
  fontWeight: 600,
  fontSize: '1rem',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
    transform: 'translateY(-4px) scale(1.02)',
  },
  '&:after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
    transition: 'all 0.6s ease',
  },
  '&:hover:after': {
    left: '100%',
  },
}));

const PatientTypeChip = styled(Chip)(({ theme, patienttype }) => {
  const colors = {
    NEW: {
      bg: `${theme.palette.info.light}30`,
      color: theme.palette.info.dark,
      border: theme.palette.info.main,
    },
    EXISTING: {
      bg: `${theme.palette.success.light}30`,
      color: theme.palette.success.dark,
      border: theme.palette.success.main,
    },
    OTHERS: {
      bg: `${theme.palette.warning.light}30`,
      color: theme.palette.warning.dark,
      border: theme.palette.warning.main,
    },
  };

  const color = colors[patienttype] || colors.OTHERS;

  return {
    backgroundColor: color.bg,
    color: color.color,
    border: `1px solid ${color.border}`,
    fontWeight: 500,
    '& .MuiChip-icon': {
      color: color.color,
    },
  };
});

const InfoItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: theme.spacing(2),
  padding: theme.spacing(1),
  borderRadius: theme.spacing(1),
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
    transform: 'translateX(5px)',
  },
}));

const IconWrapper = styled(Avatar)(({ theme }) => ({
  backgroundColor: `${theme.palette.primary.light}30`,
  color: theme.palette.primary.main,
  width: 36,
  height: 36,
  marginRight: theme.spacing(2),
}));

const ConfettiDot = styled(Box)(({ theme, size, color, top, left, delay }) => ({
  position: 'absolute',
  width: size,
  height: size,
  borderRadius: '50%',
  backgroundColor: color,
  top,
  left,
  zIndex: 5,
  opacity: 0,
  animation: `${fadeInUp} 0.6s ${delay}s forwards`,
}));

const FloatingShape = styled(Box)(({ theme, size, color, top, left, delay }) => ({
  position: 'absolute',
  width: size,
  height: size,
  borderRadius: '50%',
  backgroundColor: `${color}40`,
  top,
  left,
  zIndex: 0,
  animation: `${float} 3s ease-in-out ${delay}s infinite`,
}));

/**
 * Enhanced SessionCompleteCard component with animations and improved visuals
 * Now with support for displaying abort reason
 */
const SessionCompleteCard = ({ sessionData, onStartNew, abortReason }) => {
  const [showConfetti, setShowConfetti] = useState(false);

  // Determine if the session was aborted
  const isAborted = sessionData?.callStatus === 'abandoned' || !!abortReason;

  useEffect(() => {
    // Show confetti animation after component mounts (only for completed sessions)
    if (!isAborted) {
      const timer = setTimeout(() => {
        setShowConfetti(true);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [isAborted]);

  // Generate confetti dots (only for successful completion)
  const confettiDots = [];
  if (!isAborted) {
    const colors = ['#4CAF50', '#2196F3', '#FFC107', '#9C27B0', '#F44336'];

    for (let i = 0; i < 20; i++) {
      confettiDots.push({
        size: `${Math.floor(Math.random() * 10) + 4}px`, // 4-14px
        color: colors[Math.floor(Math.random() * colors.length)],
        top: `${Math.floor(Math.random() * 100)}%`,
        left: `${Math.floor(Math.random() * 100)}%`,
        delay: (Math.random() * 0.5).toFixed(2),
      });
    }
  }

  // Generate floating shapes
  const floatingShapes = [];
  const shapeColors = isAborted
    ? ['#F44336', '#FF9800', '#FFC107']
    : ['#4CAF50', '#2196F3', '#FFC107'];

  for (let i = 0; i < 6; i++) {
    floatingShapes.push({
      size: `${Math.floor(Math.random() * 60) + 40}px`, // 40-100px
      color: shapeColors[Math.floor(Math.random() * shapeColors.length)],
      top: `${Math.floor(Math.random() * 80) + 10}%`,
      left: `${Math.floor(Math.random() * 80) + 10}%`,
      delay: (Math.random() * 0.5).toFixed(2),
    });
  }

  // Patient type label map
  const patientTypeLabels = {
    NEW: 'New Patient',
    EXISTING: 'Existing Patient',
    OTHERS: 'Non-Patient',
  };

  // Patient type icon map
  const patientTypeIcons = {
    NEW: <AddCircleOutlineIcon />,
    EXISTING: <PersonIcon />,
    OTHERS: <HeadsetMicIcon />,
  };

  return (
    <Box sx={{ px: 2 }}>
      <Zoom in timeout={700}>
        <StyledCard isAborted={isAborted}>
          {/* Floating shapes in the background */}
          {floatingShapes.map((shape, index) => (
            <FloatingShape
              key={`shape-${index}`}
              size={shape.size}
              color={shape.color}
              top={shape.top}
              left={shape.left}
              delay={shape.delay}
            />
          ))}

          {/* Confetti animation (only for successful completion) */}
          {!isAborted &&
            showConfetti &&
            confettiDots.map((dot, index) => (
              <ConfettiDot
                key={`confetti-${index}`}
                size={dot.size}
                color={dot.color}
                top={dot.top}
                left={dot.left}
                delay={dot.delay}
              />
            ))}

          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              p: 4,
              minHeight: 320,
              position: 'relative',
              zIndex: 2,
            }}
          >
            <AnimatedContent>{isAborted ? <AbortIcon /> : <SuccessIcon />}</AnimatedContent>

            <AnimatedContent delay={0.1}>
              <Typography
                variant="h4"
                align="center"
                gutterBottom
                sx={{
                  fontWeight: 600,
                  mt: 2,
                  background: isAborted
                    ? 'linear-gradient(45deg, #D32F2F, #F44336)'
                    : 'linear-gradient(45deg, #2E7D32, #43A047)',
                  backgroundClip: 'text',
                  textFillColor: 'transparent',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {isAborted ? 'Session Aborted' : 'Session Completed'}
              </Typography>
            </AnimatedContent>

            <AnimatedContent delay={0.2}>
              <Typography
                variant="body1"
                align="center"
                sx={{
                  mb: 3,
                  maxWidth: 500,
                  mx: 'auto',
                  color: 'text.secondary',
                }}
              >
                {isAborted
                  ? 'This session was aborted before completion. You can start a new session below.'
                  : 'Thank you for completing the session. All responses have been recorded successfully and are now available for review.'}
              </Typography>
            </AnimatedContent>

            {sessionData && (
              <AnimatedContent delay={0.3}>
                <SummaryPaper>
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{
                      mb: 2,
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      color: isAborted ? 'error.main' : 'primary.main',
                    }}
                  >
                    <EventNoteIcon
                      sx={{ mr: 1, color: isAborted ? 'error.main' : 'primary.main' }}
                    />
                    Session Summary
                  </Typography>

                  <Divider sx={{ mb: 2 }} />

                  <InfoItem>
                    <IconWrapper>
                      <PersonIcon fontSize="small" />
                    </IconWrapper>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Patient Type
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                        <PatientTypeChip
                          patienttype={sessionData.patientType}
                          label={patientTypeLabels[sessionData.patientType] || 'Unknown Type'}
                          size="small"
                          icon={patientTypeIcons[sessionData.patientType]}
                        />
                      </Box>
                    </Box>
                  </InfoItem>

                  <InfoItem>
                    <IconWrapper>
                      <RadioButtonCheckedIcon fontSize="small" />
                    </IconWrapper>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Status
                      </Typography>
                      <Typography variant="body1" fontWeight={500}>
                        <Chip
                          label={isAborted ? 'Aborted' : 'Completed'}
                          size="small"
                          sx={{
                            backgroundColor: isAborted ? 'error.light' : 'success.light',
                            color: isAborted ? 'error.dark' : 'success.dark',
                            fontWeight: 500,
                            '& .MuiChip-label': { px: 1 },
                          }}
                        />
                      </Typography>
                    </Box>
                  </InfoItem>

                  <InfoItem>
                    <IconWrapper>
                      <HeadsetMicIcon fontSize="small" />
                    </IconWrapper>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Support
                      </Typography>
                      <Typography variant="body1" fontWeight={400}>
                        All call details have been saved to the system
                      </Typography>
                    </Box>
                  </InfoItem>

                  {/* Display abort reason if the session was aborted */}
                  {isAborted && abortReason && (
                    <AnimatedContent delay={0.4}>
                      <AbortReasonPaper>
                        <Typography
                          variant="subtitle2"
                          color="error.main"
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            mb: 1,
                            fontWeight: 600,
                          }}
                        >
                          <CancelIcon fontSize="small" sx={{ mr: 0.5 }} />
                          Reason for Aborting
                        </Typography>
                        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                          {abortReason}
                        </Typography>
                      </AbortReasonPaper>
                    </AnimatedContent>
                  )}
                </SummaryPaper>
              </AnimatedContent>
            )}
          </CardContent>

          <Divider
            sx={{
              '&::before, &::after': {
                borderColor: isAborted ? 'error.light' : 'success.light',
              },
            }}
          >
            <Typography
              variant="caption"
              color={isAborted ? 'error.main' : 'success.main'}
              fontWeight={500}
            >
              {isAborted ? 'Aborted' : 'Completed'}
            </Typography>
          </Divider>

          <CardActions
            sx={{
              justifyContent: 'center',
              p: 3,
              backgroundColor: 'rgba(0, 0, 0, 0.02)',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <Zoom in timeout={1000}>
              <NewSessionButton
                variant="contained"
                color="primary"
                onClick={onStartNew}
                size="large"
                startIcon={<AddCircleOutlineIcon />}
              >
                Start New Session
              </NewSessionButton>
            </Zoom>
          </CardActions>
        </StyledCard>
      </Zoom>
    </Box>
  );
};

export default SessionCompleteCard;
