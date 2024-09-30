/* eslint-disable react/prop-types */
import React from 'react';

import { Box, Card, Grid, Divider, Skeleton, CardContent } from '@mui/material';

const SectionTitle = ({ width = '60%' }) => (
  <Box
    sx={{
      bgcolor: '#013769',
      p: 1,
      borderRadius: 1,
      mb: 2,
      mt: 2,
    }}
  >
    <Skeleton variant="text" width={width} sx={{ bgcolor: 'rgba(255,255,255,0.3)' }} />
  </Box>
);

const InfoItem = () => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
    <Skeleton variant="text" width="40%" />
    <Skeleton variant="text" width="50%" />
  </Box>
);

const PatientInfoCardSkeleton = () => {
  const sections = [
    { title: '70%', items: 3 },
    { title: '80%', items: 6 },
    { title: '85%', items: 5 },
    { title: '60%', items: 3 },
    { title: '50%', items: 5 },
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
          <Skeleton variant="text" width="70%" height={40} />
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          {sections.map((section, index) => (
            <Grid item xs={12} md={6} key={index}>
              <SectionTitle width={section.title} />
              {[...Array(section.items)].map((_, i) => (
                <InfoItem key={i} />
              ))}
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default PatientInfoCardSkeleton;
