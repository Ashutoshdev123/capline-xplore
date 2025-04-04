import { subDays } from 'date-fns';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// Date picker imports
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  Box,
  Card,
  Grid,
  Table,
  Paper,
  Button,
  Divider,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  CardHeader,
  Typography,
  CardContent,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { SCHEDULE_APPOINTMENT_ACTIONS } from 'src/redux/schedule-appointment/action';

// Define the ScheduleAppointmentProduction component
const ScheduleAppointmentProduction = () => {
  const dispatch = useDispatch();

  // Local state for form values
  const [startDate, setStartDate] = useState(subDays(new Date(), 30));
  const [endDate, setEndDate] = useState(new Date());
  const [loading, setLoading] = useState(false);

  // Get production data from Redux store
  const { ivTeamProduction } = useSelector((state) => state.scheduleAppointmentReducer) || {};

  // Handle form submission
  const handleSubmit = () => {
    if (!startDate || !endDate) {
      return;
    }

    setLoading(true);

    // Format dates for API request (assuming ISO string format)
    const startDateIso = startDate.toISOString();
    const endDateIso = endDate.toISOString();

    // Prepare payload for API request
    const payload = {
      queryParams: {
        startDate: startDateIso,
        endDate: endDateIso,
      },
      cb: () => setLoading(false),
    };

    // Dispatch action to fetch production data
    dispatch({
      type: SCHEDULE_APPOINTMENT_ACTIONS.GET_IV_TEAM_PRODUCTION,
      payload,
    });
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Monitor changes to ivTeamProduction to update loading state
  useEffect(() => {
    if (ivTeamProduction) {
      setLoading(false);
    }
  }, [ivTeamProduction]);

  // Function to render the cross-tabulated data table
  const renderProductionTable = () => {
    if (!ivTeamProduction || !ivTeamProduction.admins) return null;

    // Get unique office IDs and names
    const offices = [];
    ivTeamProduction.admins.forEach((admin) => {
      admin.officeWiseCount.forEach((office) => {
        if (!offices.some((o) => o.officeId === office.officeId)) {
          offices.push({
            officeId: office.officeId,
            officeName: office.officeName,
            status: office.status,
          });
        }
      });
    });

    // Sort offices alphabetically
    offices.sort((a, b) => a.officeName.localeCompare(b.officeName));

    return (
      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: 'action.hover' }}>
                Office Name
              </TableCell>
              {ivTeamProduction.admins.map((admin) => (
                <TableCell
                  key={admin.adminId}
                  align="center"
                  sx={{ fontWeight: 'bold', backgroundColor: 'action.hover' }}
                >
                  {admin.adminName}
                </TableCell>
              ))}
              <TableCell
                align="center"
                sx={{ fontWeight: 'bold', backgroundColor: 'action.hover' }}
              >
                Total
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {offices.map((office) => (
              <TableRow key={office.officeId}>
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    color: office.status === 1 ? 'text.primary' : 'text.disabled',
                  }}
                >
                  {office.officeName}
                  {office.status !== 1 && ' (Inactive)'}
                </TableCell>

                {ivTeamProduction.admins.map((admin) => {
                  const officeData = admin.officeWiseCount.find(
                    (o) => o.officeId === office.officeId
                  );
                  return (
                    <TableCell key={`${office.officeId}-${admin.adminId}`} align="center">
                      {officeData ? officeData.appointmentCount : 0}
                    </TableCell>
                  );
                })}

                {/* Calculate row total */}
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                  {ivTeamProduction.admins.reduce((total, admin) => {
                    const officeData = admin.officeWiseCount.find(
                      (o) => o.officeId === office.officeId
                    );
                    return total + (officeData ? officeData.appointmentCount : 0);
                  }, 0)}
                </TableCell>
              </TableRow>
            ))}

            {/* Total row */}
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: 'action.hover' }}>
                Total
              </TableCell>
              {ivTeamProduction.admins.map((admin) => (
                <TableCell
                  key={`total-${admin.adminId}`}
                  align="center"
                  sx={{ fontWeight: 'bold', backgroundColor: 'action.hover' }}
                >
                  {admin.totalAppointments}
                </TableCell>
              ))}

              {/* Grand total */}
              <TableCell
                align="center"
                sx={{ fontWeight: 'bold', backgroundColor: 'action.hover' }}
              >
                {ivTeamProduction.admins.reduce((sum, admin) => sum + admin.totalAppointments, 0)}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    );
  };

  return (
    <Card>
      <CardHeader title="IV Team Production Report" />
      <Divider />
      <CardContent>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* From Date Picker */}
          <Grid item xs={12} md={4}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="From Date"
                value={startDate}
                onChange={(newDate) => setStartDate(newDate)}
                renderInput={(params) => <TextField {...params} fullWidth />}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    variant: 'outlined',
                  },
                }}
              />
            </LocalizationProvider>
          </Grid>

          {/* To Date Picker */}
          <Grid item xs={12} md={4}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="To Date"
                value={endDate}
                onChange={(newDate) => setEndDate(newDate)}
                renderInput={(params) => <TextField {...params} fullWidth />}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    variant: 'outlined',
                  },
                }}
              />
            </LocalizationProvider>
          </Grid>

          {/* Generate Report Button */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', height: '100%', alignItems: 'center' }}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={handleSubmit}
                disabled={loading || !startDate || !endDate}
                sx={{ height: '56px' }}
              >
                {loading ? <CircularProgress size={24} /> : 'Generate Report'}
              </Button>
            </Box>
          </Grid>
        </Grid>

        {/* Display Summary Information */}
        {!loading && ivTeamProduction && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Summary
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1">
                  <strong>Date Range:</strong> {formatDate(ivTeamProduction.dateRange.from)} to{' '}
                  {formatDate(ivTeamProduction.dateRange.to)}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1">
                  <strong>Total Admins:</strong> {ivTeamProduction.totalRecords}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1">
                  <strong>Total Appointments:</strong>{' '}
                  {ivTeamProduction.admins?.reduce(
                    (sum, admin) => sum + admin.totalAppointments,
                    0
                  ) || 0}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Loading State */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {/* Empty State */}
        {!loading && !ivTeamProduction && (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
            <Typography variant="body1" color="text.secondary">
              Select a date range to generate the production report
            </Typography>
          </Box>
        )}

        {/* Production Data Table */}
        {!loading && ivTeamProduction && renderProductionTable()}
      </CardContent>
    </Card>
  );
};

export default ScheduleAppointmentProduction;
