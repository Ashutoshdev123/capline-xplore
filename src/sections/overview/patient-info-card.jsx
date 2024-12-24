/* eslint-disable react/prop-types */
import React, { useState } from 'react';

import PersonIcon from '@mui/icons-material/Person';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import {
  Box,
  Card,
  Grid,
  Avatar,
  Divider,
  Tooltip,
  Accordion,
  Typography,
  IconButton,
  CardContent,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';

const InfoItem = ({ label, value, emphasized = false }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value || '');
      setIsCopied(true);
      setShowTooltip(true);
      setTimeout(() => {
        setIsCopied(false);
        setShowTooltip(false);
      }, 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Box sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="caption" component="div" color="text.secondary" sx={{ mb: 0.5 }}>
          {label}
        </Typography>
        <Typography
          variant={emphasized ? 'subtitle1' : 'body2'}
          component="div"
          sx={{
            fontWeight: emphasized ? 600 : 400,
            color: emphasized ? 'primary.main' : 'text.primary',
          }}
        >
          {value || 'N/A'}
        </Typography>
      </Box>
      <Tooltip
        open={showTooltip}
        title={isCopied ? 'Copied!' : 'Copy to clipboard'}
        placement="top"
        arrow
      >
        <IconButton
          size="small"
          onClick={handleCopy}
          sx={{
            ml: 1,
            color: isCopied ? 'success.main' : 'action.active',
            '&:hover': {
              backgroundColor: isCopied ? 'success.light' : 'action.hover',
            },
          }}
        >
          {isCopied ? <CheckCircleIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
        </IconButton>
      </Tooltip>
    </Box>
  );
};

const AccordionHeader = ({ icon: Icon, title, count }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
    <Icon sx={{ mr: 2, color: 'primary.main' }} />
    <Typography variant="subtitle1" sx={{ fontWeight: 600, flexGrow: 1 }}>
      {title}
    </Typography>
    {count && (
      <Typography variant="caption" color="text.secondary">
        {count} items
      </Typography>
    )}
  </Box>
);

const PatientInfoCard = ({ patientData }) => {
  const [expanded, setExpanded] = useState('personal');

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  function getFullAddress(data) {
    const parts = [data.address1, data.address2, data.city, data.state, data.zip].filter(Boolean);
    return parts.join(', ');
  }

  function getInitials(name) {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }

  const sections = {
    personal: [
      { label: 'Patient ID', key: 'patientID', emphasized: true },
      { label: 'Date of Birth', key: 'patientDOB' },
      { label: 'Age', key: 'patientAge' },
      { label: 'SSN', key: 'ssn' },
      { label: 'Home Phone', key: 'homePhone' },
      { label: 'Work Phone', key: 'workPhone' },
      { label: 'Mobile Phone', key: 'cellularPhone' },
      { label: 'Full Address', value: getFullAddress(patientData) },
    ],
    primaryInsurance: [
      { label: 'Subscriber Name', key: 'subscirberName', emphasized: true },
      { label: 'Subscriber ID', key: 'primarySubscriberPatientId' },
      { label: 'Subscriber D.O.B', key: 'primarySubscriberPatientDob' },
      { label: 'Member ID', key: 'primMemberID' },
      { label: 'Insurance Name', key: 'primaryInsuranceName' },
      { label: 'Employer', key: 'primaryEmployer' },
      { label: 'Benefits Remaining', key: 'primaryBenefitsRemaining' },
      { label: 'Remaining Deductible', key: 'primaryRemainingDeductible' },
      { label: 'Patient is Subscriber', key: 'primarySubscriberPatientStatus' },
    ],
    secondaryInsurance: [
      { label: 'Member ID', key: 'secMemberID', emphasized: true },
      { label: 'Insurance Name', key: 'secondaryInsuranceName' },
      { label: 'Employer', key: 'secondaryEmployer' },
      { label: 'Benefits Remaining', key: 'secondryBenefitsRemaining' },
      { label: 'Remaining Deductible', key: 'secondryRemainingDeductible' },
    ],
  };

  return (
    <Card
      sx={{
        width: '100%',
        margin: 'auto',
        mt: 2,
        boxShadow: '0 0 24px rgba(0,0,0,0.1)',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header with Avatar */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: 'primary.main',
                  fontSize: '1.5rem',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
              >
                {getInitials(patientData.patientName)}
              </Avatar>
            </Grid>
            <Grid item>
              <Typography variant="h5" component="div" sx={{ fontWeight: 600 }}>
                {patientData.patientName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Patient ID: {patientData.patientID}
              </Typography>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Accordions */}
        <Box sx={{ mt: 2 }}>
          {/* Personal Information Accordion */}
          <Accordion
            expanded={expanded === 'personal'}
            onChange={handleAccordionChange('personal')}
            sx={{
              '&:before': { display: 'none' },
              boxShadow: 'none',
              '&:not(:last-child)': { mb: 2 },
              '&.Mui-expanded': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: '#f8f9fa',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <AccordionHeader
                icon={PersonIcon}
                title="Personal Information"
                count={sections.personal.length}
              />
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={4}>
                {sections.personal.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.key || item.label}>
                    <InfoItem
                      label={item.label}
                      value={item.key ? patientData[item.key] : item.value}
                      emphasized={item.emphasized}
                    />
                  </Grid>
                ))}
              </Grid>
            </AccordionDetails>
          </Accordion>

          {/* Primary Insurance Accordion */}
          <Accordion
            expanded={expanded === 'primary'}
            onChange={handleAccordionChange('primary')}
            sx={{
              '&:before': { display: 'none' },
              boxShadow: 'none',
              '&:not(:last-child)': { mb: 2 },
              '&.Mui-expanded': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: '#f8f9fa',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <AccordionHeader
                icon={HealthAndSafetyIcon}
                title="Primary Insurance"
                count={sections.primaryInsurance.length}
              />
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={4}>
                {sections.primaryInsurance.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.key}>
                    <InfoItem
                      label={item.label}
                      value={patientData[item.key]}
                      emphasized={item.emphasized}
                    />
                  </Grid>
                ))}
              </Grid>
            </AccordionDetails>
          </Accordion>

          {/* Secondary Insurance Accordion */}
          <Accordion
            expanded={expanded === 'secondary'}
            onChange={handleAccordionChange('secondary')}
            sx={{
              '&:before': { display: 'none' },
              boxShadow: 'none',
              '&.Mui-expanded': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: '#f8f9fa',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <AccordionHeader
                icon={LocalHospitalIcon}
                title="Secondary Insurance"
                count={sections.secondaryInsurance.length}
              />
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={4}>
                {sections.secondaryInsurance.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.key}>
                    <InfoItem
                      label={item.label}
                      value={patientData[item.key]}
                      emphasized={item.emphasized}
                    />
                  </Grid>
                ))}
              </Grid>
            </AccordionDetails>
          </Accordion>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PatientInfoCard;
