/* eslint-disable arrow-body-style */
import React from 'react';

import PersonIcon from '@mui/icons-material/Person';
import MessageIcon from '@mui/icons-material/Message';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Box, Card, Grid, Typography, CardContent } from '@mui/material';

const data = [
  {
    id: 1,
    title: 'Weekly sales',
    value: '714k',
    trend: '+2.6%',
    icon: <ShoppingBagIcon sx={{ fontSize: 40, color: '#3DBE76' }} />,
    color: '#DFF6E7',
    trendColor: 'green',
  },
  {
    id: 2,
    title: 'New users',
    value: '1.35m',
    trend: '-0.1%',
    icon: <PersonIcon sx={{ fontSize: 40, color: '#8C6AF3' }} />,
    color: '#F4EAFD',
    trendColor: 'purple',
  },
  {
    id: 3,
    title: 'Purchase orders',
    value: '1.72m',
    trend: '+2.8%',
    icon: <ShoppingCartIcon sx={{ fontSize: 40, color: '#FFB020' }} />,
    color: '#FFF5E6',
    trendColor: '#FFB020',
  },
  {
    id: 4,
    title: 'Messages',
    value: '234',
    trend: '+3.6%',
    icon: <MessageIcon sx={{ fontSize: 40, color: '#FF5252' }} />,
    color: '#FFE6E6',
    trendColor: 'red',
  },
];

const Analytics = () => {
  return (
    <div style={{ padding: '0 16px', overflow: 'hidden' }}>
      <Grid container spacing={1} justifyContent="center" sx={{
        maxWidth: '1300px', 
        margin: '0 auto', 
      }}>
        {data.map((card) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={3}
            key={card.id}
            sx={{ p: 2 }} 
          >
            <Card
              sx={{
                backgroundColor: card.color,
                width: '100%',
                position: 'relative',
                borderRadius: '12px',
                boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                transition: '0.3s',
                '&:hover': { boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.2)' },
              }}
            >
              <Box
                component="img"
                src="/assets/background/shape-square.svg"
                sx={{
                  top: 0,
                  left: -20,
                  width: 240,
                  zIndex: -1,
                  height: 240,
                  opacity: 0.24,
                  position: 'absolute',
                }}
              />
              <CardContent>
                <Box display="flex" justifyContent="space-between">
                  {card.icon}
                  <Typography variant="body2" sx={{ color: card.trendColor, fontWeight: 'bold' }}>
                    {card.trend}
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ marginTop: 2, color: '#333' }}>
                  {card.title}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 'bold', color: '#000', marginTop: 1 }}
                >
                  {card.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Analytics;