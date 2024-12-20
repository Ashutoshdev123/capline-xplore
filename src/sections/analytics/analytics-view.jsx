/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable import/no-self-import */
/* eslint-disable arrow-body-style */

import React, { useEffect } from 'react';
import { useDispatch, useSelector  } from 'react-redux';

import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import MessageIcon from '@mui/icons-material/Message';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { Box, Card, Grid, Typography, CardContent } from '@mui/material';

import { ANALYTICS_ACTION } from 'src/redux/analytics/actions';

// import Analyticchart from './analytics-chart';

const Analytics = () => {
  const dispatch = useDispatch();

  const { data: analyticsData = [] } = useSelector((state) => state.analyticsReducer);

  const iconMap = {
    gptChatsCount: <MessageIcon sx={{ fontSize: 40, color: '#3DBE76' }} />,
    dailyPatientSearchCount: <PersonSearchIcon sx={{ fontSize: 40, color: '#8C6AF3' }} />,
    weeklyPatientSearchCount: <CalendarMonthIcon sx={{ fontSize: 40, color: '#FFB020' }} />,
    currentActiveUsersCount: <PeopleIcon sx={{ fontSize: 40, color: '#FF5252' }} />,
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
    gptChatsCount: 'GPT Chats',   
    dailyPatientSearchCount: 'Patient Search', 
    weeklyPatientSearchCount: 'Weekly Patient Search',
    currentActiveUsersCount: 'Current Active Users',  
  };

  const SvgMap = {
    gptChatsCount: '/assets/background/shape.svg',   
    dailyPatientSearchCount: '/assets/background/shape3.svg', 
    weeklyPatientSearchCount: '/assets/background/shape4.svg',
    currentActiveUsersCount: '/assets/background/shape5.svg',  
  };

  const fetchAllAnalytics = () => {
    dispatch({
      type: ANALYTICS_ACTION.GET_ANALYTICS_DATA,
      payload: {},
    });
  };

  useEffect(() => {
    fetchAllAnalytics();
  }, []);

  return (
    <div style={{ padding: '0 16px', overflow: 'hidden' }}>
      <Grid container spacing={1} justifyContent="center" sx={{
        maxWidth: '1300px', 
        margin: '0 auto', 
      }}>
        {Object.keys(analyticsData).map((card) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={3}
            key={card}
            sx={{ p: 2 }} 
          >
            <Card
              sx={{
                backgroundColor: colorMap[card] || '#F0F0F0', 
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
                src={SvgMap[card]}
                sx={{
                  top: 0,
                  left: -20,
                  width: 240,
                  zIndex: -1,
                  height: 240,
                  opacity: 0.8,
                  position: 'absolute',
                }}
              />
              <CardContent>
                <Box display="flex" justifyContent="space-between">
                  {iconMap[card] || <PersonIcon />}
                </Box>
                <Typography variant="h6" sx={{ marginTop: 2,
                    fontWeight: '500', color: fontColorMap[card] || '#4A90E2', }}>
                  {fontTitle[card] }
                </Typography>
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 'bold', color: '#000', marginTop: 1 }}
                >
                  {analyticsData[card]}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
        {/* <Analyticchart /> */}
      </Grid>
    </div>
  );
};

export default Analytics;
