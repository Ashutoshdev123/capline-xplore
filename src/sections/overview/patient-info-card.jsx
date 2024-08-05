/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React from 'react';

import { Card, Grid, Divider, Typography, CardContent } from '@mui/material';

const InfoItem = ({ label, value }) => (
  <Grid item xs={12} sm={6}>
    <Typography variant="body2" color="text.secondary">
      {label}:
    </Typography>
    <Typography variant="body1" gutterBottom>
      {value || '-'}
    </Typography>
  </Grid>
);

const PatientInfoCard = ({ patientData }) => {
  const a = 10;

  return (
    <Card sx={{ width :'100%', margin: 'auto', mt: 4, border: '1px solid #E0E0E0' }}>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          Patient Information
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <InfoItem label="Patient ID" value={patientData.patientID} />
          <InfoItem label="Patient Name" value={patientData.patientName} />
          <InfoItem label="Date of Birth" value={patientData.patientDOB} />
          <InfoItem label="Subscriber Name" value={patientData.subscirberName} />
          <InfoItem label="Primary Member ID" value={patientData.primMemberID} />
          <InfoItem label="Secondary Member ID" value={patientData.secMemberID} />
          <InfoItem label="SSN" value={patientData.ssn} />
          <InfoItem label="Insurance Name" value={patientData.insuranceName} />
          <InfoItem label="Home Phone" value={patientData.homePhone} />
          <InfoItem label="Work Phone" value={patientData.workPhone} />
          <InfoItem label="Cellular Phone" value={patientData.cellularPhone} />
          <InfoItem label="Address 1" value={patientData.address1} />
          <InfoItem label="Address 2" value={patientData.address2} />
          <InfoItem label="City" value={patientData.city} />
          <InfoItem label="State" value={patientData.state} />
          <InfoItem label="ZIP" value={patientData.zip} />
        </Grid>
      </CardContent>
    </Card>
  );
};

export default PatientInfoCard;
