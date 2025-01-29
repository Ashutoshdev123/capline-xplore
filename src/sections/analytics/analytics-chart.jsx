import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import SouthIcon from '@mui/icons-material/South';
import NorthIcon from '@mui/icons-material/North';import { 
  Box, 
  Card, 
  useTheme,
  CardHeader,
  useMediaQuery
} from '@mui/material';

import { ANALYTICS_ACTION } from 'src/redux/analytics/actions';

import Chart, { useChart } from 'src/components/chart';

const AppWebsiteVisits = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const dispatch = useDispatch();
  const { dailyDetailedAnalytics = [] } = useSelector((state) => state.analyticsReducer);

  useEffect(() => {
    dispatch({
      type: ANALYTICS_ACTION.DAILY_DETAILED_ANALYTICS,
      payload: {},
    });
  }, [dispatch]);

  const currentWeekData = dailyDetailedAnalytics.slice(-7);
  const previousWeekData = dailyDetailedAnalytics.slice(-14, -7);
  
  const currentWeekTotal = currentWeekData.reduce((sum, item) => sum + (item?.total_messages || 0), 0);
  const previousWeekTotal = previousWeekData.reduce((sum, item) => sum + (item?.total_messages || 0), 0);

  const percentageChange = previousWeekTotal
    ? (((currentWeekTotal - previousWeekTotal) / previousWeekTotal) * 100).toFixed(2)
    : "N/A";

    const isPositiveChange = currentWeekTotal > previousWeekTotal;
  
  const ChangeIcon = isPositiveChange ? NorthIcon : SouthIcon;
  const changeColor = isPositiveChange ? '#22C55E' : '#B71D18';

  const dates = dailyDetailedAnalytics.length
    ? dailyDetailedAnalytics.map((item) => item?.date || '')
    : ['No Data'];
  const uniqueUsers = dailyDetailedAnalytics.length
    ? dailyDetailedAnalytics.map((item) => item?.unique_users || 0)
    : [0];
  const totalConversations = dailyDetailedAnalytics.length
    ? dailyDetailedAnalytics.map((item) => item?.total_conversations || 0)
    : [0];

  const chartOptions = useChart({
    colors: ['#00AB55', '#FFC107'],
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'light',
        type: 'vertical',
        shadeIntensity: 0.5,
        gradientToColors: ['#00FFAA', '#FFDA6C'],
        inverseColors: true,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90, 100],
      },
    },
    dates,
    xaxis: {
      type: 'datetime',
      categories: dates,
      labels: {
        style: {
          fontSize: isMobile ? '10px' : '12px',
        },
        rotateAlways: isMobile,
        rotate: isMobile ? -45 : 0,
      },
    },
    yaxis: {
      min: 0,
      max: 50,
      tickAmount: 5,
      labels: {
        style: {
          fontSize: isMobile ? '10px' : '12px',
        },
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (value) => 
          typeof value !== 'undefined' ? `${value.toFixed(0)} ` : value,
      },
    },
    legend: {
      position: isMobile ? 'bottom' : 'top',
      fontSize: isMobile ? '12px' : '14px',
      horizontalAlign: 'right',
    },
    grid: {
      padding: {
        left: isMobile ? 5 : 10,
        right: isMobile ? 5 : 10,
      },
    },
  });

  const chartSeries = [
    {
      name: 'Unique Users',
      data: uniqueUsers,
    },
    {
      name: 'Total Conversations',
      data: totalConversations,
    },
  ];

  return (
    <Card 
      sx={{ 
        width: '100%',
        height: '100%',
        margin: '0 auto',
        boxShadow: 3,
        borderRadius: 2,
        overflow: 'hidden'
      }}
    >
      <CardHeader
        title="GPT Stats"
        subheader={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ChangeIcon sx={{ color: changeColor, fontSize: 'small' }} />
          <Box component="span" sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
            <Box 
              component="span" 
              sx={{ 
                color: changeColor,
                fontFamily: 'inherit'
              }}
            >
              {Math.abs(percentageChange)}%
            </Box>
            {` ${isPositiveChange ? 'more' : 'less'} than last week`}
            </Box>
        </Box>
        }
        sx={{
          p: { xs: 2, sm: 3 },
          '& .MuiCardHeader-title': {
            fontSize: { xs: '1.25rem', sm: '1.5rem' },
          },
        }}
      />
      
      
      <Box 
        sx={{ 
          p: { xs: 1, sm: 2, md: 3 }, 
          pb: { xs: 2, sm: 3 },
          height: { xs: '300px', sm: '350px', md: '400px' },
        }} 
        dir="ltr"
      >
        <Chart
          type="area"
          series={chartSeries}
          options={chartOptions}
          height="100%"
          width="100%"
        />
      </Box>
    </Card>
  );
};

export default AppWebsiteVisits;