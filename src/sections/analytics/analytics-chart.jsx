/* eslint-disable no-else-return */
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import SouthIcon from '@mui/icons-material/South';
import NorthIcon from '@mui/icons-material/North';
import { Box, Card, CardHeader, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { ANALYTICS_ACTION } from 'src/redux/analytics/actions';

import Chart, { useChart } from 'src/components/chart';

const AppWebsiteVisits = () => {
  const dispatch = useDispatch();
  const [viewType, setViewType] = useState('recent');

  const { dailyDetailedAnalytics = [] } = useSelector((state) => state.analyticsReducer);
  const { periodComparison } = useSelector((state) => state.analyticsReducer);

  useEffect(() => {
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);

    dispatch({
      type: ANALYTICS_ACTION.DAILY_DETAILED_ANALYTICS,
      payload: {
        startDate: thirtyDaysAgo.toISOString().split('T')[0],
        endDate: today.toISOString().split('T')[0],
      },
    });
  
    dispatch({
      type: ANALYTICS_ACTION.PERIOD_COMPARISON,
      payload: {
        startDate: thirtyDaysAgo.toISOString().split('T')[0],
        endDate: today.toISOString().split('T')[0],
      },
    });
  }, [dispatch, viewType]);

  const handleViewChange = (event, newView) => {
    if (newView !== null) {
      setViewType(newView);
    }
  };

  const getDisplayData = () => {
    if (viewType === 'recent') {
      const data = [...dailyDetailedAnalytics];
      return data.slice(Math.max(data.length - 15, 0));
    } else {
      const data = [...dailyDetailedAnalytics];
      return data.slice(Math.max(data.length - 30, 0));
    }
  };

  const displayData = getDisplayData();

  const currentWeekData = viewType === 'recent' ? displayData.slice(-7) : [];
  const previousWeekData = viewType === 'recent' ? displayData.slice(-14, -7) : [];

  const getCurrentAndPreviousPeriodData = () => {
    if (viewType === 'monthly') {
      const halfLength = Math.floor(displayData.length / 2);
      return {
        currentPeriod: displayData.slice(-halfLength),
        previousPeriod: displayData.slice(-displayData.length, -halfLength),
      };
    }
    return {
      currentPeriod: currentWeekData,
      previousPeriod: previousWeekData,
    };
  };

  const { currentPeriod, previousPeriod } = getCurrentAndPreviousPeriodData();

  const currentTotal = currentPeriod.reduce((sum, item) => sum + (item?.total_messages || 0), 0);
  const previousTotal = previousPeriod.reduce((sum, item) => sum + (item?.total_messages || 0), 0);

  const messagesPercentageChange = previousTotal
    ? (((currentTotal - previousTotal) / previousTotal) * 100).toFixed(2)
    : 'N/A';

  const isMessagesPositiveChange = currentTotal > previousTotal;

  const currentPeriodUsers = periodComparison?.data?.find(
    (item) => item.time_period === 'Current Period'
  )?.unique_users || 0;
  
  const previousPeriodUsers = periodComparison?.data?.find(
    (item) => item.time_period === 'Previous Period'
  )?.unique_users || 0;
  
  console.log('Period Comparison Data:', {
    raw: periodComparison,
    current: currentPeriodUsers,
    previous: previousPeriodUsers
  });

  const usersPercentageChange = previousPeriodUsers
    ? (((currentPeriodUsers - previousPeriodUsers) / previousPeriodUsers) * 100).toFixed(2)
    : 'N/A';

  const isUsersPositiveChange = currentPeriodUsers > previousPeriodUsers;

  const sortedData = [...displayData].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  const dates = sortedData.map((item) => item?.date || '');
  const uniqueUsers = sortedData.map((item) => item?.unique_users || 0);
  const totalConversations = sortedData.map((item) => item?.total_conversations || 0);

  const chartOptions = useChart({
    colors: ['#00AB55', '#FFC107'],
    stroke: { curve: 'smooth', width: 2 },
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
    xaxis: {
      type: 'datetime',
      categories: dates.map((date) => new Date(date).toISOString().split('T')[0]),
      labels: { format: 'dd MMM' },
    },
    yaxis: {
      min: 0,
      max: 50, 
      tickAmount: 5,  
    },
    
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (value) => (typeof value !== 'undefined' ? `${value.toFixed(0)} ` : value),
      },
    },
  });

  const chartSeries = [
    { name: 'Unique Users', data: uniqueUsers },
    { name: 'Total Conversations', data: totalConversations },
  ];

  return (
    <Card>
     <CardHeader
  title="GPT Stats"
  subheader={
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        {isMessagesPositiveChange ? (
          <NorthIcon sx={{ color: '#22C55E', fontSize: '15px' }} />
        ) : (
          <SouthIcon sx={{ color: '#B71D18', fontSize: '15px' }} />
        )}
        <Box component="span">
          <Box
            component="span"
            sx={{ color: isMessagesPositiveChange ? '#22C55E' : '#B71D18' }}
          >
            {Math.abs(messagesPercentageChange)}%
          </Box>
          {viewType === 'recent'
            ? ` ${isMessagesPositiveChange ? 'more' : 'less'} messages than last week`
            : ` ${isMessagesPositiveChange ? 'more' : 'less'} messages than first half of month`}
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
        {isUsersPositiveChange ? (
          <NorthIcon sx={{ color: '#22C55E', fontSize: '15px' }} />
        ) : (
          <SouthIcon sx={{ color: '#B71D18', fontSize: '15px' }} />
        )}
        <Box component="span">
          <Box
            component="span"
            sx={{ color: isUsersPositiveChange ? '#22C55E' : '#B71D18' }}
          >
            {Math.abs(usersPercentageChange)}%
          </Box>
          {` unique users compared to previous month`}
        </Box>
      </Box>

      <Box sx={{ textAlign: 'right', my: 2, mt:-6 }}>
        <ToggleButtonGroup value={viewType} exclusive onChange={handleViewChange}>
          <ToggleButton value="recent" sx={{ fontSize: '10px', padding: '6px 8px' }}>
            Last 14 Days
          </ToggleButton>
          <ToggleButton value="monthly" sx={{ fontSize: '10px', padding: '6px 8px' }}>
            This Month
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Box>
  }
/>


      <Box sx={{ height: '410px', width: '100%' }}>  {/* adjust the height and width of inner side elsment of chart  */}
        <Chart type="area" series={chartSeries} options={chartOptions} height="100%" width="100%" />
      </Box>
    </Card>
  );
};

export default AppWebsiteVisits;