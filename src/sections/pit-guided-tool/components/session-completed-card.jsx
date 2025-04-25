/* eslint-disable react/prop-types */
import React from 'react';

import { styled } from '@mui/material/styles';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Box, Card, Button, Divider, Typography, CardContent, CardActions } from '@mui/material';

// Styled components
const StyledCard = styled(Card)(({ theme }) => ({
  minHeight: 400,
  borderRadius: 16,
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
  },
}));

const SuccessIcon = styled(CheckCircleOutlineIcon)(({ theme }) => ({
  fontSize: 64,
  color: theme.palette.success.main,
  marginBottom: theme.spacing(2),
}));

/**
 * SessionCompleteCard component to display when session is completed
 * @param {Object} props
 * @param {Object} props.sessionData - The completed session data
 * @param {Function} props.onStartNew - Function to call to start a new session
 */
const SessionCompleteCard = ({ sessionData, onStartNew }) => (
  <Box sx={{ px: 2 }}>
    <StyledCard>
      <CardContent
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
          minHeight: 320,
        }}
      >
        <SuccessIcon />

        <Typography variant="h4" align="center" gutterBottom>
          Session Completed
        </Typography>

        <Typography variant="body1" align="center" paragraph>
          Thank you for completing the session. All responses have been recorded successfully.
        </Typography>

        {sessionData && (
          <Box sx={{ mt: 2, p: 2, bgcolor: 'background.paper', borderRadius: 2, width: '100%' }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Session Summary
            </Typography>

            {/* <Typography variant="body2" paragraph>
              <strong>Session ID:</strong> {sessionData.id}
            </Typography> */}

            <Typography variant="body2" paragraph>
              <strong>Patient Type:</strong>{' '}
              {sessionData.patientType === 'NEW' ? 'New Patient' : 'Existing Patient'}
            </Typography>

            <Typography variant="body2">
              <strong>Status:</strong> Completed
            </Typography>
          </Box>
        )}
      </CardContent>

      <Divider />

      <CardActions sx={{ justifyContent: 'center', p: 2 }}>
        <Button variant="contained" color="primary" onClick={onStartNew} size="large">
          Start New Session
        </Button>
      </CardActions>
    </StyledCard>
  </Box>
);

export default SessionCompleteCard;
