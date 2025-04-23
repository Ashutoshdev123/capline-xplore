/* eslint-disable react/prop-types */
import React from 'react';

import { styled } from '@mui/material/styles';
import PhoneIcon from '@mui/icons-material/Phone';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import {
  Box,
  Card,
  // Button,
  Select,
  Divider,
  MenuItem,
  TextField,
  Typography,
  InputLabel,
  CardContent,
  // CardActions,
  FormControl,
  FormHelperText,
  // CircularProgress,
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

const CardHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  borderRadius: '16px 16px 0 0',
}));

/**
 * PatientInfoCard component to collect patient information
 * @param {Object} props
 * @param {Object} props.patientInfo - The patient info state
 * @param {Function} props.onChange - Function to call when field changes
 * @param {Function} props.onSubmit - Function to call when submitting
 * @param {Array} props.offices - Array of office objects
 * @param {Boolean} props.isSubmitting - Whether submission is in progress
 * @param {Object} props.errors - Form validation errors
 */
const PatientInfoCard = ({
  patientInfo,
  onChange,
  onSubmit,
  offices = [],
  isSubmitting,
  errors = {},
}) => {
  const { patientName, patientNumber, officeId } = patientInfo;

  // const isFormValid = patientName && patientNumber && officeId;

  return (
    <Box sx={{ px: 2 }}>
      <StyledCard>
        <CardHeader>
          <Typography variant="h5">Patient Information</Typography>
          <Typography variant="subtitle1">
            Enter the patient details to begin the call flow
          </Typography>
        </CardHeader>

        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <PersonIcon color="action" sx={{ mt: 3 }} />
              <TextField
                fullWidth
                label="Patient Name *"
                name="patientName"
                value={patientName || ''}
                onChange={onChange}
                variant="outlined"
                required
                error={!!errors.patientName}
                helperText={errors.patientName}
                placeholder="Enter patient's full name"
                InputLabelProps={{
                  shrink: true,
                  sx: { position: 'static', transform: 'none', mb: 1 },
                }}
                InputProps={{
                  sx: { borderRadius: 1 },
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <PhoneIcon color="action" sx={{ mt: 3 }} />
              <TextField
                fullWidth
                label="Patient Number *"
                name="patientNumber"
                value={patientNumber || ''}
                onChange={onChange}
                variant="outlined"
                required
                error={!!errors.patientNumber}
                helperText={errors.patientNumber}
                placeholder="Enter contact number"
                InputLabelProps={{
                  shrink: true,
                  sx: { position: 'static', transform: 'none', mb: 1 },
                }}
                InputProps={{
                  sx: { borderRadius: 1 },
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <BusinessIcon color="action" sx={{ mt: 3 }} />
              <FormControl fullWidth required error={!!errors.officeId}>
                <InputLabel
                  id="office-select-label"
                  sx={{ position: 'static', transform: 'none', mb: 1 }}
                >
                  Office *
                </InputLabel>
                <Select
                  labelId="office-select-label"
                  name="officeId"
                  value={officeId || ''}
                  onChange={onChange}
                  displayEmpty
                  sx={{ borderRadius: 1 }}
                  renderValue={(selected) => {
                    if (!selected) {
                      return <em>Select an office</em>;
                    }

                    const selectedOffice = offices.find((office) => office.id === selected);
                    return selectedOffice ? selectedOffice.officeName : 'Select an office';
                  }}
                >
                  {!Array.isArray(offices) || offices.length === 0 ? (
                    <MenuItem value="" disabled>
                      Loading offices...
                    </MenuItem>
                  ) : (
                    offices.map((office) => (
                      <MenuItem key={office.id} value={office.id}>
                        {office.officeName}
                      </MenuItem>
                    ))
                  )}
                </Select>
                {errors.officeId && <FormHelperText>{errors.officeId}</FormHelperText>}
              </FormControl>
            </Box>
          </Box>
        </CardContent>

        <Divider />

        {/* <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={onSubmit}
            disabled={!isFormValid || isSubmitting}
            endIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : null}
            sx={{
              bgcolor: '#E8EAED',
              color: '#5F6368',
              '&:hover': {
                bgcolor: '#D8DCE1',
              },
            }}
          >
            {isSubmitting ? 'Submitting...' : 'Next'}
          </Button>
        </CardActions> */}
      </StyledCard>
    </Box>
  );
};

export default PatientInfoCard;
