/* eslint-disable react/prop-types */
/* eslint-disable import/no-extraneous-dependencies */
import React, { useState } from 'react';

import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import {
  Box,
  Card,
  Grid,
  Divider,
  Tooltip,
  Typography,
  IconButton,
  CardContent,
} from '@mui/material';

const SectionTitle = ({ title }) => (
  <Box
    sx={{
      bgcolor: '#013769',
      color: '#FFFFFF',
      p: 1,
      borderRadius: 1,
      mb: 2,
      mt: 2,
    }}
  >
    <Typography
      variant="subtitle1"
      sx={{
        fontWeight: 'bold',
      }}
    >
      {title}
    </Typography>
  </Box>
);

const InfoItem = ({ label, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, alignItems: 'center' }}>
      <Typography variant="body2" color="text.secondary" sx={{ mr: 1, flexBasis: '40%' }}>
        {label}:
      </Typography>
      <Typography
        variant="body2"
        sx={{ fontWeight: 'medium', flexBasis: '50%', wordBreak: 'break-word' }}
      >
        {value || '-'}
      </Typography>
      <Tooltip title={copied ? 'Copied!' : 'Copy'} placement="top">
        <IconButton onClick={handleCopy} size="small" sx={{ flexBasis: '10%' }}>
          <ContentCopyIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

const PatientInfoCard = ({ patientData }) => {
  const infoSections = [
    {
      title: 'Personal Information',
      items: [
        { label: 'Patient ID', key: 'patientID' },
        { label: 'Date of Birth', key: 'patientDOB' },
        { label: 'SSN', key: 'ssn' },
      ],
    },
    {
      title: 'Primary Insurance Information',
      items: [
        { label: 'Subscriber Name', key: 'subscirberName' },
        { label: 'Primary Member ID', key: 'primMemberID' },
        { label: 'Insurance Name', key: 'primaryInsuranceName' },
        { label: 'Employer', key: 'primaryEmployer' },
        { label: 'Benefits Remaining', key: 'primaryBenefitsRemaining' },
        { label: 'Remaining Deductible', key: 'primaryRemainingDeductible' },
      ],
    },
    {
      title: 'Secondary Insurance Information',
      items: [
        { label: 'Secondary Member ID', key: 'secMemberID' },
        { label: 'Insurance Name', key: 'secondaryInsuranceName' },
        { label: 'Employer', key: 'secondaryEmployer' },
        { label: 'Benefits Remaining', key: 'secondryBenefitsRemaining' },
        { label: 'Remaining Deductible', key: 'secondryRemainingDeductible' },
      ],
    },
    {
      title: 'Contact Information',
      items: [
        { label: 'Home Phone', key: 'homePhone' },
        { label: 'Work Phone', key: 'workPhone' },
        { label: 'Cellular Phone', key: 'cellularPhone' },
      ],
    },
    {
      title: 'Address',
      items: [
        { label: 'Address 1', key: 'address1' },
        { label: 'Address 2', key: 'address2' },
        { label: 'City', key: 'city' },
        { label: 'State', key: 'state' },
        { label: 'ZIP', key: 'zip' },
      ],
    },
  ];

  return (
    <Card
      sx={{
        width: '100%',
        margin: 'auto',
        mt: 2,
        borderRadius: 2,
        boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.2), 0 12px 24px -4px rgba(145, 158, 171, 0.12)',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: 'medium' }}>
            {patientData.patientName}
          </Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          {infoSections.map((section, index) => (
            <Grid item xs={12} md={6} key={index}>
              <SectionTitle title={section.title} />
              {section.items.map((item) => (
                <InfoItem key={item.key} label={item.label} value={patientData[item.key]} />
              ))}
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default PatientInfoCard;
