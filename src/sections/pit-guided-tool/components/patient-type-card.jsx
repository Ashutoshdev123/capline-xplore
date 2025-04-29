/* eslint-disable react/prop-types */
import React, { useState } from 'react';

import { styled } from '@mui/material/styles';
import PersonIcon from '@mui/icons-material/Person';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  Box,
  Card,
  Zoom,
  Grow,
  Radio,
  Paper,
  Divider,
  Tooltip,
  Typography,
  RadioGroup,
  CardContent,
  FormControl,
  FormControlLabel,
} from '@mui/material';

// Styled components with enhanced design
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

const StyledCardHeader = styled(Box)(({ theme }) => ({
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

const StyledOptionPaper = styled(Paper)(({ theme, selected }) => ({
  borderRadius: theme.spacing(2),
  transition: 'all 0.3s ease',
  marginBottom: theme.spacing(2.5),
  position: 'relative',
  overflow: 'hidden',
  border: selected ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent',
  boxShadow: selected
    ? `0 8px 16px ${theme.palette.primary.main}30`
    : '0 4px 8px rgba(0, 0, 0, 0.05)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: selected
      ? `0 12px 20px ${theme.palette.primary.main}40`
      : '0 8px 16px rgba(0, 0, 0, 0.1)',
  },
  '&:after': selected
    ? {
        content: '""',
        position: 'absolute',
        top: 0,
        right: 0,
        borderWidth: '0 24px 24px 0',
        borderStyle: 'solid',
        borderColor: `${theme.palette.primary.main} transparent`,
      }
    : {},
}));

const OptionItem = styled(FormControlLabel)(({ theme }) => ({
  margin: 0,
  padding: theme.spacing(2),
  width: '100%',
  '& .MuiFormControlLabel-label': {
    width: '100%',
  },
}));

const StyledRadio = styled(Radio)(({ theme }) => ({
  '&.Mui-checked': {
    color: theme.palette.primary.main,
  },
  transition: 'transform 0.2s ease',
  '&:hover': {
    transform: 'scale(1.1)',
  },
}));

const IconContainer = styled(Box)(({ theme, selected }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: selected ? theme.palette.primary.main : theme.palette.action.hover,
  color: selected ? theme.palette.primary.contrastText : theme.palette.primary.main,
  marginRight: theme.spacing(2),
  transition: 'all 0.3s ease',
}));

const PatientTypeDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  marginTop: theme.spacing(0.5),
  fontSize: '0.85rem',
}));

const SelectedIndicator = styled(CheckCircleIcon)(({ theme }) => ({
  position: 'absolute',
  top: 12,
  right: 12,
  color: theme.palette.primary.main,
  fontSize: 22,
}));

/**
 * Enhanced PatientTypeCard component with improved visuals and interactions
 */
const PatientTypeCard = ({ patientType, onChange, onSubmit, onBack, isSubmitting }) => {
  const [hovered, setHovered] = useState(null);

  const patientTypes = [
    {
      value: 'NEW',
      title: 'New Patient',
      description: 'First time visiting our facilities',
      icon: <PersonAddIcon />,
      tooltip: 'Select this option for patients without existing records in our system',
    },
    {
      value: 'EXISTING',
      title: 'Existing Patient',
      description: 'Returning for follow-up or new consultation',
      icon: <PersonIcon />,
      tooltip: 'Select this option for patients with existing records in our system',
    },
    {
      value: 'OTHERS',
      title: 'Others - Non Patient',
      description: 'Inquiries, vendor calls, or third-party services',
      icon: <HelpOutlineIcon />,
      tooltip: 'Select this option for calls not directly related to patient care',
    },
  ];

  return (
    <Box sx={{ px: 2 }}>
      <Zoom in timeout={500}>
        <StyledCard>
          <StyledCardHeader>
            <Typography variant="h5" fontWeight="600" mb={1}>
              Patient Type
            </Typography>
            <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
              Select the patient type to start the session
            </Typography>
          </StyledCardHeader>

          <CardContent sx={{ p: 4 }}>
            <Grow in timeout={800}>
              <FormControl component="fieldset" fullWidth>
                <RadioGroup value={patientType || ''} onChange={onChange}>
                  {patientTypes.map((type, index) => {
                    const isSelected = patientType === type.value;
                    const isHovered = hovered === type.value;

                    return (
                      <Grow
                        in
                        key={type.value}
                        timeout={600 + index * 150}
                        style={{ transformOrigin: '0 0 0' }}
                      >
                        <Tooltip title={type.tooltip} placement="right" arrow>
                          <StyledOptionPaper
                            elevation={isSelected || isHovered ? 4 : 1}
                            selected={isSelected}
                            onMouseEnter={() => setHovered(type.value)}
                            onMouseLeave={() => setHovered(null)}
                          >
                            <OptionItem
                              value={type.value}
                              control={
                                <StyledRadio
                                  color="primary"
                                  sx={{
                                    transform: isSelected ? 'scale(1.1)' : 'scale(1)',
                                  }}
                                />
                              }
                              label={
                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                  <IconContainer selected={isSelected || isHovered}>
                                    {type.icon}
                                  </IconContainer>
                                  <Box>
                                    <Typography
                                      variant="body1"
                                      fontWeight={isSelected ? 600 : 400}
                                      color={isSelected ? 'primary.main' : 'text.primary'}
                                    >
                                      {type.title}
                                    </Typography>
                                    <PatientTypeDescription>
                                      {type.description}
                                    </PatientTypeDescription>
                                  </Box>
                                </Box>
                              }
                            />
                            {isSelected && <SelectedIndicator />}
                          </StyledOptionPaper>
                        </Tooltip>
                      </Grow>
                    );
                  })}
                </RadioGroup>
              </FormControl>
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
              Patient Classification
            </Typography>
          </Divider>
        </StyledCard>
      </Zoom>
    </Box>
  );
};

export default PatientTypeCard;
