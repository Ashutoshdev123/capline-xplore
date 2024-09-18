/* eslint-disable react/prop-types */
import React from 'react';

import { Box, Card, Grid, Divider, Skeleton, Typography, CardContent } from '@mui/material';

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

const SkeletonItem = () => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
    <Skeleton variant="text" width="40%" height={24} />
    <Skeleton variant="text" width="50%" height={24} />
  </Box>
);

const PatientInfoCardSkeleton = () => {
  const sections = [
    { title: 'Personal Information', items: 3 },
    { title: 'Contact Information', items: 3 },
    { title: 'Address', items: 5 },
    { title: 'Insurance Information', items: 4 },
  ];

  return (
    <Card
      sx={{
        width: '100%',
        // maxWidth: 800,
        margin: 'auto',
        mt: 2,
        borderRadius: 2,
        boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.2), 0 12px 24px -4px rgba(145, 158, 171, 0.12)',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Skeleton variant="text" width="60%" height={32} />
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          {sections.map((section, index) => (
            <Grid item xs={12} md={6} key={index}>
              <SectionTitle title={section.title} />
              {[...Array(section.items)].map((_, i) => (
                <SkeletonItem key={i} />
              ))}
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default PatientInfoCardSkeleton;
