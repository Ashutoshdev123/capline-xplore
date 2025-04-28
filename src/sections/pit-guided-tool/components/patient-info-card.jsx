/* eslint-disable prefer-template */
/* eslint-disable react/prop-types */
import React, { useState } from 'react';

import { styled } from '@mui/material/styles';
import PhoneIcon from '@mui/icons-material/Phone';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import {
  Box,
  Card,
  Grow,
  Zoom,
  Select,
  Divider,
  MenuItem,
  TextField,
  Typography,
  InputLabel,
  CardContent,
  FormControl,
  FormHelperText,
  InputAdornment,
} from '@mui/material';

// Styled components with enhanced aesthetics
const StyledCard = styled(Card)(({ theme }) => ({
  minHeight: 400,
  borderRadius: 16,
  boxShadow: '0 12px 24px rgba(0, 0, 0, 0.08), 0 8px 16px rgba(0, 0, 0, 0.06)',
  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.12), 0 12px 20px rgba(0, 0, 0, 0.08)',
  },
}));

const CardHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  padding: theme.spacing(3, 3, 4),
  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
  color: theme.palette.primary.contrastText,
  borderRadius: '16px 16px 0 0',
  position: 'relative',
  overflow: 'hidden',
  '&:after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '6px',
    background: `linear-gradient(90deg, transparent, ${theme.palette.primary.light}, transparent)`,
    opacity: 0.6,
  },
}));

const StyledFormField = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(3),
  transition: 'transform 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateX(5px)',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(1.5),
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },
    '&.Mui-focused': {
      boxShadow: `0 4px 12px ${theme.palette.primary.main}25`,
    },
  },
  '& .MuiInputLabel-root': {
    fontWeight: 500,
  },
}));

const StyledSelectField = styled(Select)(({ theme }) => ({
  borderRadius: theme.spacing(1.5),
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  },
  '&.Mui-focused': {
    boxShadow: `0 4px 12px ${theme.palette.primary.main}25`,
  },
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 48,
  height: 48,
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.light + '30',
  color: theme.palette.primary.main,
  marginTop: theme.spacing(1),
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: theme.palette.primary.light + '50',
    transform: 'scale(1.1) rotate(5deg)',
  },
}));

const FieldLabel = styled(InputLabel)(({ theme }) => ({
  position: 'static',
  transform: 'none',
  marginBottom: theme.spacing(1),
  color: theme.palette.text.primary,
  fontWeight: 500,
  fontSize: '0.9rem',
}));

/**
 * Enhanced PatientInfoCard component to collect patient information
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
  const [fieldFocus, setFieldFocus] = useState({
    name: false,
    number: false,
    office: false,
  });

  const handleFocus = (field) => {
    setFieldFocus((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setFieldFocus((prev) => ({ ...prev, [field]: false }));
  };

  return (
    <Box sx={{ px: 2 }}>
      <Zoom in timeout={500}>
        <StyledCard>
          <CardHeader>
            <Typography variant="h5" fontWeight="600" mb={1}>
              Patient Information
            </Typography>
            <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
              Enter the patient details to begin the call flow
            </Typography>
          </CardHeader>

          <CardContent sx={{ p: 4 }}>
            <Grow in timeout={800}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <StyledFormField>
                  <IconWrapper>
                    <PersonIcon fontSize="medium" />
                  </IconWrapper>
                  <Box sx={{ flexGrow: 1 }}>
                    <FieldLabel htmlFor="patient-name" required>
                      Patient Name
                    </FieldLabel>
                    <StyledTextField
                      fullWidth
                      id="patient-name"
                      name="patientName"
                      value={patientName || ''}
                      onChange={onChange}
                      onFocus={() => handleFocus('name')}
                      onBlur={() => handleBlur('name')}
                      variant="outlined"
                      required
                      error={!!errors.patientName}
                      helperText={errors.patientName}
                      placeholder="Enter patient's full name"
                      InputProps={{
                        sx: {
                          borderRadius: 1.5,
                          backgroundColor: fieldFocus.name ? 'rgba(0, 0, 0, 0.01)' : 'transparent',
                        },
                        startAdornment: (
                          <InputAdornment
                            position="start"
                            sx={{ display: { xs: 'none', sm: 'flex' } }}
                          >
                            <PersonIcon color="action" sx={{ fontSize: 20, opacity: 0.6 }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </StyledFormField>

                <StyledFormField>
                  <IconWrapper>
                    <PhoneIcon fontSize="medium" />
                  </IconWrapper>
                  <Box sx={{ flexGrow: 1 }}>
                    <FieldLabel htmlFor="patient-number" required>
                      Patient Number
                    </FieldLabel>
                    <StyledTextField
                      fullWidth
                      id="patient-number"
                      name="patientNumber"
                      value={patientNumber || ''}
                      onChange={onChange}
                      onFocus={() => handleFocus('number')}
                      onBlur={() => handleBlur('number')}
                      variant="outlined"
                      required
                      error={!!errors.patientNumber}
                      helperText={errors.patientNumber}
                      placeholder="Enter contact number"
                      InputProps={{
                        sx: {
                          borderRadius: 1.5,
                          backgroundColor: fieldFocus.number
                            ? 'rgba(0, 0, 0, 0.01)'
                            : 'transparent',
                        },
                        startAdornment: (
                          <InputAdornment
                            position="start"
                            sx={{ display: { xs: 'none', sm: 'flex' } }}
                          >
                            <PhoneIcon color="action" sx={{ fontSize: 20, opacity: 0.6 }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </StyledFormField>

                <StyledFormField>
                  <IconWrapper>
                    <BusinessIcon fontSize="medium" />
                  </IconWrapper>
                  <Box sx={{ flexGrow: 1 }}>
                    <FormControl fullWidth required error={!!errors.officeId}>
                      <FieldLabel htmlFor="office-select" required>
                        Office
                      </FieldLabel>
                      <StyledSelectField
                        id="office-select"
                        labelId="office-select-label"
                        name="officeId"
                        value={officeId || ''}
                        onChange={onChange}
                        onFocus={() => handleFocus('office')}
                        onBlur={() => handleBlur('office')}
                        displayEmpty
                        MenuProps={{
                          PaperProps: {
                            sx: {
                              maxHeight: 300,
                              borderRadius: 2,
                              boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
                            },
                          },
                        }}
                        sx={{
                          borderRadius: 1.5,
                          backgroundColor: fieldFocus.office
                            ? 'rgba(0, 0, 0, 0.01)'
                            : 'transparent',
                        }}
                        renderValue={(selected) => {
                          if (!selected) {
                            return (
                              <Typography
                                color="text.secondary"
                                sx={{ display: 'flex', alignItems: 'center' }}
                              >
                                <BusinessIcon sx={{ mr: 1, fontSize: 20, opacity: 0.6 }} />
                                Select an office
                              </Typography>
                            );
                          }

                          const selectedOffice = offices.find((office) => office.id === selected);
                          return (
                            <Typography sx={{ display: 'flex', alignItems: 'center' }}>
                              <BusinessIcon sx={{ mr: 1, fontSize: 20, opacity: 0.8 }} />
                              {selectedOffice ? selectedOffice.officeName : 'Select an office'}
                            </Typography>
                          );
                        }}
                      >
                        {!Array.isArray(offices) || offices.length === 0 ? (
                          <MenuItem value="" disabled>
                            <Box sx={{ display: 'flex', alignItems: 'center', py: 0.5 }}>
                              <Typography>Loading offices...</Typography>
                            </Box>
                          </MenuItem>
                        ) : (
                          offices.map((office) => (
                            <MenuItem
                              key={office.id}
                              value={office.id}
                              sx={{
                                borderRadius: 1,
                                my: 0.5,
                                mx: 1,
                                '&:hover': {
                                  backgroundColor: (theme) => theme.palette.primary.light + '20',
                                },
                              }}
                            >
                              <Box sx={{ display: 'flex', alignItems: 'center', py: 0.5 }}>
                                <BusinessIcon
                                  sx={{ mr: 1.5, color: 'primary.main', opacity: 0.7 }}
                                />
                                <Typography>{office.officeName}</Typography>
                              </Box>
                            </MenuItem>
                          ))
                        )}
                      </StyledSelectField>
                      {errors.officeId && <FormHelperText>{errors.officeId}</FormHelperText>}
                    </FormControl>
                  </Box>
                </StyledFormField>
              </Box>
            </Grow>
          </CardContent>

          <Divider
            sx={{
              '&::before, &::after': {
                borderColor: 'primary.light',
              },
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Patient Details
            </Typography>
          </Divider>
        </StyledCard>
      </Zoom>
    </Box>
  );
};

export default PatientInfoCard;
