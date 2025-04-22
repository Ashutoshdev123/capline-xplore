/* eslint-disable react/prop-types */
import React from 'react';

import { styled } from '@mui/material/styles';
import PersonIcon from '@mui/icons-material/Person';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import {
  Box,
  Card,
  Radio,
  Paper,
  Button,
  Divider,
  Typography,
  RadioGroup,
  CardContent,
  CardActions,
  FormControl,
  FormControlLabel,
  CircularProgress,
} from '@mui/material';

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

const StyledCardHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  borderRadius: '16px 16px 0 0',
}));

const OptionItem = styled(FormControlLabel)(({ theme }) => ({
  margin: theme.spacing(1, 0),
  padding: theme.spacing(1.5),
  borderRadius: 8,
  width: '100%',
  transition: 'background-color 0.2s ease',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

/**
 * PatientTypeCard component to select patient type and start session
 * @param {Object} props
 * @param {String} props.patientType - The selected patient type
 * @param {Function} props.onChange - Function to call when type changes
 * @param {Function} props.onSubmit - Function to call when submitting
 * @param {Function} props.onBack - Function to call to go back
 * @param {Boolean} props.isSubmitting - Whether submission is in progress
 */
const PatientTypeCard = ({ patientType, onChange, onSubmit, onBack, isSubmitting }) => (
  <Box sx={{ px: 2 }}>
    <StyledCard>
      <StyledCardHeader>
        <Typography variant="h5">Patient Type</Typography>
        <Typography variant="subtitle1">Select the patient type to start the session</Typography>
      </StyledCardHeader>

      <CardContent sx={{ p: 3 }}>
        <FormControl component="fieldset" fullWidth>
          <RadioGroup value={patientType || ''} onChange={onChange}>
            <Paper elevation={1} sx={{ mb: 2, borderRadius: 2 }}>
              <OptionItem
                value="NEW"
                control={<Radio color="primary" />}
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <PersonAddIcon sx={{ mr: 1 }} />
                    <Typography variant="body1">New Patient</Typography>
                  </Box>
                }
              />
            </Paper>

            <Paper elevation={1} sx={{ mb: 2, borderRadius: 2 }}>
              <OptionItem
                value="EXISTING"
                control={<Radio color="primary" />}
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <PersonIcon sx={{ mr: 1 }} />
                    <Typography variant="body1">Existing Patient</Typography>
                  </Box>
                }
              />
            </Paper>
            <Paper elevation={1} sx={{ mb: 2, borderRadius: 2 }}>
              <OptionItem
                value="OTHERS"
                control={<Radio color="primary" />}
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <PersonIcon sx={{ mr: 1 }} />
                    <Typography variant="body1">Others-Non Patient</Typography>
                  </Box>
                }
              />
            </Paper>
          </RadioGroup>
        </FormControl>
      </CardContent>

      <Divider />

      <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
        <Button variant="outlined" onClick={onBack} disabled={isSubmitting}>
          Back
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={onSubmit}
          disabled={!patientType || isSubmitting}
          endIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : null}
        >
          {isSubmitting ? 'Starting...' : 'Start Session'}
        </Button>
      </CardActions>
    </StyledCard>
  </Box>
);

export default PatientTypeCard;
