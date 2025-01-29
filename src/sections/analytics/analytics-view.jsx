/* eslint-disable prefer-template */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import MessageIcon from '@mui/icons-material/Message';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { Box, Card, Grid, useTheme, Container, Typography, CardContent, useMediaQuery } from '@mui/material';

import { ANALYTICS_ACTION } from 'src/redux/analytics/actions';

import TopWords from './analytics-box';
import AppWebsiteVisits from './analytics-chart';

const Analytics = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { data: analyticsData = [] } = useSelector((state) => state.analyticsReducer);

  const iconMap = {
    gptChatsCount: <MessageIcon sx={{ fontSize: { xs: 30, sm: 35, md: 40 }, color: '#3DBE76' }} />,
    dailyPatientSearchCount: <PersonSearchIcon sx={{ fontSize: { xs: 30, sm: 35, md: 40 }, color: '#8C6AF3' }} />,
    weeklyPatientSearchCount: <CalendarMonthIcon sx={{ fontSize: { xs: 30, sm: 35, md: 40 }, color: '#FFB020' }} />,
    currentActiveUsersCount: <PeopleIcon sx={{ fontSize: { xs: 30, sm: 35, md: 40 }, color: '#FF5252' }} />,
  };

  const colorMap = {
    gptChatsCount: '#dbffe2',
    dailyPatientSearchCount: '#e8c8f0',
    weeklyPatientSearchCount: '#fff0c9',
    currentActiveUsersCount: '#ffd8d4',
  };

  const fontColorMap = {
    gptChatsCount: '#116b13',
    dailyPatientSearchCount: '#5e0b83',
    weeklyPatientSearchCount: '#766820',
    currentActiveUsersCount: '#782619',
  };

  const fontTitle = {
    gptChatsCount: 'GPT Chat Interactions',
    dailyPatientSearchCount: 'Daily Patient Search',
    weeklyPatientSearchCount: 'Weekly Patient Search',
    currentActiveUsersCount: 'Active Users',
  };

  const SvgMap = {
    gptChatsCount: '/assets/background/shape.svg',
    dailyPatientSearchCount: '/assets/background/shape3.svg',
    weeklyPatientSearchCount: '/assets/background/shape4.svg',
    currentActiveUsersCount: '/assets/background/shape5.svg',
  };

  useEffect(() => {
    dispatch({
      type: ANALYTICS_ACTION.GET_ANALYTICS_DATA,
      payload: {},
    });
  }, [dispatch]);

  const formatNumber = (number) => {
    const num = Number(number);
    return num >= 1000 ? (num / 1000).toFixed(1) + 'K+' : num;
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3 } }}>
      <Grid 
        container 
        spacing={{ xs: 2, sm: 3 }}
        sx={{ mb: { xs: 2, sm: 3 } }}
      >
        {Object.keys(analyticsData).map((card) => (
          <Grid 
            item 
            xs={12}
            sm={6}
            md={3}
            key={card}
          >
            <Card
              sx={{
                backgroundColor: colorMap[card] || '#F0F0F0',
                position: 'relative',
                borderRadius: '12px',
                height: '100%',
                boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                transition: '0.3s',
                '&:hover': { 
                  boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.2)',
                  transform: 'translateY(-2px)'
                },
              }}
            >
              <Box
                component="img"
                src={SvgMap[card]}
                sx={{
                  top: 0,
                  left: { xs: -10, sm: -20 },
                  width: { xs: 200, sm: 240 },
                  height: { xs: 200, sm: 240 },
                  opacity: 0.8,
                  position: 'absolute',
                  zIndex: 0,
                }}
              />
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box display="flex" justifyContent="space-between">
                  {iconMap[card] || <PersonIcon />}
                </Box>
                <Typography
                  variant={isMobile ? "subtitle1" : "h6"}
                  sx={{ 
                    mt: 2,
                    fontWeight: '500',
                    color: fontColorMap[card] || '#4A90E2',
                    fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' }
                  }}
                >
                  {fontTitle[card]}
                </Typography>
                <Typography 
                  variant={isMobile ? "h5" : "h4"}
                  sx={{ 
                    fontWeight: 'bold',
                    color: '#000',
                    mt: 1,
                    fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
                  }}
                >
                  {formatNumber(analyticsData[card])}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid 
        container 
        spacing={{ xs: 2, sm: 3 }}
        sx={{
          flexDirection: { xs: 'column', lg: 'row' }
        }}
      >
        <Grid 
          item 
          xs={12} 
          lg={9}
          sx={{
            width: '100%',
            order: { xs: 2, lg: 1 }
          }}
        >
          <Box sx={{ 
            width: '100%',
            height: '100%',
            minHeight: { xs: 300, sm: 400 }
          }}>
            <AppWebsiteVisits />
          </Box>
        </Grid>

        <Grid 
          item 
          xs={12} 
          lg={3}
          sx={{
            order: { xs: 1, lg: 2 },
            width: '100%'
          }}
        >
          <Box sx={{
            width: '100%',
            height: '100%',
            minHeight: { xs: 200, sm: 300 }
          }}>
            <TopWords />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Analytics;