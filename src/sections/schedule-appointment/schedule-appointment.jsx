/* eslint-disable no-nested-ternary */
/* eslint-disable react-hooks/exhaustive-deps */
import { format } from 'date-fns';
import enUS from 'date-fns/locale/en-US';
import enUS from 'date-fns/locale/en-US';
import { useDispatch, useSelector } from 'react-redux';
import React, { useMemo, useState, useEffect } from 'react';

import SearchIcon from '@mui/icons-material/Search';
import ResetIcon from '@mui/icons-material/RestartAlt';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import FilterListIcon from '@mui/icons-material/FilterList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  Box,
  Grid,
  Paper,
  Table,
  Stack,
  Select,
  Button,
  TableRow,
  MenuItem,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  Accordion,
  Typography,
  TableContainer,
  InputAdornment,
  TablePagination,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { PATIENT_ACTIONS } from 'src/redux/patient/action';
import { SCHEDULE_APPOINTMENT_ACTIONS } from 'src/redux/schedule-appointment/action';

import AppointmentDetailModal from './update-appointment';

const ScheduleAppointmentView = () => {
  const [filter, setFilter] = useState({
    officeId: '',
    appointmentDate: format(new Date(), 'yyyy-MM-dd'),
    insuranceName: '',
    pitRemarks: '', // Filter for PIT remarks
    textMessage: '', // Filter for Text Sent status
    agentNameForCall: '', // Filter for Agent Name
    followUpText: '', // Filter for Follow Up Text
    esUpdateRequired: '', // Filter for ES Update Required By PIT
    statusOfCoverage: '', // Filter for Status of Coverage
    planType: '', // Filter for Plan Type
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [expandedFilters, setExpandedFilters] = useState(false);

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  const dispatch = useDispatch();

  const { appointments, appointmentsByOffice, pagination } = useSelector(
    (state) => state.scheduleAppointmentReducer
  );

  // Get office data from patient reducer
  const { officeData } = useSelector((state) => state.patientReducer);

  // Load office data
  const loadOfficeData = () => {
    dispatch({
      type: PATIENT_ACTIONS.GET_OFFICES,
      payload: {
        queryParams: {},
      },
    });
  };

  const fetchAppointmentsByOffice = () => {
    if (filter.officeId || filter.appointmentDate) {
      dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.GET_APPOINTMENT_BY_OFFICE_AND_DATE,
        payload: {
          queryParams: {
            officeId: filter.officeId,
            appointmentDate: filter.appointmentDate,
          },
        },
      });
    } else {
      // If no office is selected, get all appointments
      dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.GET_ALL_APPOINTMENT,
        payload: {
          queryParams: {
            page: pagination.currentPage || 1,
            perPage: pagination.perPage || 10,
          },
        },
      });
    }
  };

  const handleRowClick = (appointment) => {
    setSelectedAppointment(appointment);
    setIsModalOpen(true);
  };

  useEffect(() => {
    loadOfficeData();
  }, []);

  useEffect(() => {
    if (
      filter.officeId ||
      filter.appointmentDate ||
      (pagination.currentPage && pagination.perPage)
    ) {
      dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.GET_APPOINTMENT_BY_OFFICE_AND_DATE,
        payload: {
          queryParams: {
            page: pagination.currentPage,
            perPage: pagination.perPage,
            officeId: filter?.officeId,
            appointmentDate: filter?.appointmentDate,
          },
        },
      });
    }
  }, [pagination.currentPage, filter?.officeId, filter?.appointmentDate]);
  }, [pagination.currentPage, filter?.officeId, filter?.appointmentDate]);

  useEffect(() => {
    fetchAppointmentsByOffice();
  }, [filter.officeId, filter.appointmentDate]);

  const handleChangeRowsPerPage = (event) => {
    const newPerPage = parseInt(event.target.value, 10);
    dispatch({
      type: SCHEDULE_APPOINTMENT_ACTIONS.GET_APPOINTMENT_BY_OFFICE_AND_DATE,
      payload: {
        queryParams: {
          page: 1,
          perPage: newPerPage,
          officeId: filter?.officeId,
          appointmentDate: filter?.appointmentDate,
          officeId: filter?.officeId,
          appointmentDate: filter?.appointmentDate,
        },
      },
    });
  };

  const onPageChange = (page) => {
    dispatch({
      type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: page,
        },
      },
    });
  };

  const resetFilters = () => {
    setFilter({
      officeId: '',
      appointmentDate: '',
      insuranceName: '',
      pitRemarks: '',
      textMessage: '',
      agentNameForCall: '',
      followUpText: '',
      esUpdateRequired: '',
      statusOfCoverage: '',
      planType: '',
    });
    setQuery('');
    setExpandedFilters(false);
  };

  // Extract unique insurance names from appointment data
  const uniqueInsuranceNames = useMemo(() => {
    const baseData =
      filter.officeId || filter.appointmentDate ? appointmentsByOffice : appointments;
    const baseData =
      filter.officeId || filter.appointmentDate ? appointmentsByOffice : appointments;
    const insuranceSet = new Set();

    if (baseData && baseData.length > 0) {
      baseData.forEach((appointment) => {
        if (appointment.insuranceName) {
          insuranceSet.add(appointment.insuranceName);
        }
      });
    }

    return Array.from(insuranceSet).sort();
  }, [appointments, appointmentsByOffice, filter.officeId, filter.appointmentDate]);

  // Extract unique values for filtering from pitDetails and ivDetails
  const {
    uniquePitRemarks,
    uniqueTextMessages,
    uniqueAgentNames,
    uniqueFollowUpTexts,
    uniqueStatusOfCoverage,
    uniquePlanTypes,
    uniquePlanTypes,
  } = useMemo(() => {
    const baseData =
      filter.officeId || filter.appointmentDate ? appointmentsByOffice : appointments;
    const baseData =
      filter.officeId || filter.appointmentDate ? appointmentsByOffice : appointments;
    const remarksSet = new Set();
    const textMessageSet = new Set();
    const agentNameSet = new Set();
    const followUpTextSet = new Set();
    const statusOfCoverageSet = new Set();
    const planTypeSet = new Set();
    const planTypeSet = new Set();

    if (baseData && baseData.length > 0) {
      baseData.forEach((appointment) => {
        // Extract PIT Remarks
        if (appointment.pitDetails?.followUpRemarksByPIT) {
          remarksSet.add(appointment.pitDetails.followUpRemarksByPIT);
        }

        // Extract Text Message statuses
        if (appointment.pitDetails?.textMessage) {
          textMessageSet.add(appointment.pitDetails.textMessage);
        }

        // Extract Agent Names
        if (appointment.pitDetails?.agentNameForCall) {
          agentNameSet.add(appointment.pitDetails.agentNameForCall);
        }

        // Extract Follow Up Texts
        if (appointment.pitDetails?.followUpText) {
          followUpTextSet.add(appointment.pitDetails.followUpText);
        }

        // Extract Status of Coverage from ivDetails
        if (appointment.ivDetails?.statusOfCoverage) {
          statusOfCoverageSet.add(appointment.ivDetails.statusOfCoverage);
        }

        // Extract Plan Type from ivDetails
        if (appointment.ivDetails?.planType) {
          planTypeSet.add(appointment.ivDetails.planType);
        }

        // Extract Plan Type from ivDetails
        if (appointment.ivDetails?.planType) {
          planTypeSet.add(appointment.ivDetails.planType);
        }
      });
    }

    return {
      uniquePitRemarks: Array.from(remarksSet).sort(),
      uniqueTextMessages: Array.from(textMessageSet).sort(),
      uniqueAgentNames: Array.from(agentNameSet).sort(),
      uniqueFollowUpTexts: Array.from(followUpTextSet).sort(),
      uniqueStatusOfCoverage: Array.from(statusOfCoverageSet).sort(),
      uniquePlanTypes: Array.from(planTypeSet).sort(),
      uniquePlanTypes: Array.from(planTypeSet).sort(),
    };
  }, [appointments, appointmentsByOffice, filter.officeId]);

  // Filter data based on selected filters
  const filteredData = useMemo(() => {
    let result = filter.officeId || filter.appointmentDate ? appointmentsByOffice : appointments;

    // Apply insurance name filter
    if (filter.insuranceName && result && result.length > 0) {
      result = result.filter((appointment) => appointment.insuranceName === filter.insuranceName);
    }

    // Apply PIT remarks filter
    if (filter.pitRemarks && result && result.length > 0) {
      result = result.filter(
        (appointment) => appointment.pitDetails?.followUpRemarksByPIT === filter.pitRemarks
      );
    }

    // Apply Text Message filter
    if (filter.textMessage && result && result.length > 0) {
      result = result.filter(
        (appointment) => appointment.pitDetails?.textMessage === filter.textMessage
      );
    }

    // Apply Agent Name filter
    if (filter.agentNameForCall && result && result.length > 0) {
      result = result.filter(
        (appointment) => appointment.pitDetails?.agentNameForCall === filter.agentNameForCall
      );
    }

    // Apply Follow Up Text filter
    if (filter.followUpText && result && result.length > 0) {
      result = result.filter(
        (appointment) => appointment.pitDetails?.followUpText === filter.followUpText
      );
    }

    // Apply ES Update Required filter
    if (filter.esUpdateRequired && result && result.length > 0) {
      const isRequired = filter.esUpdateRequired === 'YES';
      result = result.filter((appointment) => {
        // Check both firstEsUpdateRequiredByPIT and esUpdateRequiredByPIT from ivDetails
        const pitUpdateRequired = appointment.pitDetails?.firstEsUpdateRequiredByPIT === isRequired;
        const ivUpdateRequired = appointment.ivDetails?.esUpdateRequiredByPIT === isRequired;

        return pitUpdateRequired || ivUpdateRequired;
      });
    }

    // Apply Status of Coverage filter
    if (filter.statusOfCoverage && result && result.length > 0) {
      result = result.filter(
        (appointment) => appointment.ivDetails?.statusOfCoverage === filter.statusOfCoverage
      );
    }

    // Apply Plan Type filter
    if (filter.planType && result && result.length > 0) {
      result = result.filter((appointment) => appointment.ivDetails?.planType === filter.planType);
    }

    // Apply Plan Type filter
    if (filter.planType && result && result.length > 0) {
      result = result.filter((appointment) => appointment.ivDetails?.planType === filter.planType);
    }

    // Apply search query filter
    if (query && result && result.length > 0) {
      const lowerCaseQuery = query.toLowerCase().trim();
      result = result.filter(
        (appointment) =>
          (appointment.patientName &&
            appointment.patientName.toLowerCase().includes(lowerCaseQuery)) ||
          (appointment.patientId &&
            String(appointment.patientId).toLowerCase().includes(lowerCaseQuery)) ||
          (appointment.subscriberName &&
            appointment.subscriberName.toLowerCase().includes(lowerCaseQuery))
      );
    }

    return result;
  }, [
    appointments,
    appointmentsByOffice,
    filter.officeId,
    filter.insuranceName,
    filter.appointmentDate,
    filter.appointmentDate,
    filter.pitRemarks,
    filter.textMessage,
    filter.agentNameForCall,
    filter.followUpText,
    filter.esUpdateRequired,
    filter.statusOfCoverage,
    filter.planType,
    debouncedQuery,
  ]);

  const toggleFilters = () => {
    setExpandedFilters(!expandedFilters);
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Schedule Appointment Tracker</Typography>
        </Stack>

        {/* Quick Filters */}
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Box sx={{ width: '12rem' }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              Office
            </Typography>
            <Select
              size="small"
              value={filter.officeId}
              onChange={(e) => setFilter((prev) => ({ ...prev, officeId: e.target.value }))}
              sx={{ width: '100%' }}
              displayEmpty
            >
              <MenuItem value="">All Offices</MenuItem>
              {officeData &&
                officeData.map((office) => (
                  <MenuItem key={office.id} value={office.id}>
                    {office.officeName}
                  </MenuItem>
                ))}
            </Select>
          </Box>

          <Box sx={{ width: '12rem' }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              Appointment Date
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enUS}>
              <DatePicker
                format="MM/dd/yyyy"
                value={filter.appointmentDate ? new Date(filter.appointmentDate) : null}
                onChange={(newDate) => {
                  setFilter((prev) => ({
                    ...prev,
                    appointmentDate: newDate ? format(newDate, 'yyyy-MM-dd') : '',
                  }));
                }}
                slotProps={{
                  textField: {
                    size: 'small',
                    fullWidth: true,
                    sx: { width: '100%' },
                  },
                }}
              />
            </LocalizationProvider>
          </Box>

          <Box sx={{ width: '20rem' }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              Search
            </Typography>
            <TextField
              size="small"
              placeholder="Search by Patient Name or ID"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{ width: '100%' }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Button variant="outlined" startIcon={<FilterListIcon />} onClick={toggleFilters}>
              Filters
            </Button>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Button variant="contained" onClick={resetFilters}>
              <ResetIcon />
              Reset
            </Button>
          </Box>
        </Stack>

        {/* Advanced Filters Accordion */}
        <Accordion expanded={expandedFilters} onChange={toggleFilters}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="filter-panel-content"
            id="filter-panel-header"
          >
            <Typography>Advanced Filters</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              {/* Filter for Status of Coverage */}
              <Grid item xs={12} md={3}>
                <Select
                  size="small"
                  value={filter.statusOfCoverage}
                  onChange={(e) =>
                    setFilter((prev) => ({ ...prev, statusOfCoverage: e.target.value }))
                  }
                  displayEmpty
                  sx={{ width: '100%' }}
                >
                  <MenuItem value="">All Coverage Statuses</MenuItem>
                  {uniqueStatusOfCoverage.map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>

              {/* Filter for Plan Type - New addition */}
              <Grid item xs={12} md={3}>
                <Select
                  size="small"
                  value={filter.planType}
                  onChange={(e) => setFilter((prev) => ({ ...prev, planType: e.target.value }))}
                  displayEmpty
                  sx={{ width: '100%' }}
                >
                  <MenuItem value="">All Plan Types</MenuItem>
                  {uniquePlanTypes.map((planType) => (
                    <MenuItem key={planType} value={planType}>
                      {planType}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>

              <Grid item xs={12} md={3}>
                <Select
                  size="small"
                  value={filter.insuranceName}
                  onChange={(e) =>
                    setFilter((prev) => ({ ...prev, insuranceName: e.target.value }))
                  }
                  displayEmpty
                  sx={{ width: '100%' }}
                >
                  <MenuItem value="">All Insurance</MenuItem>
                  {uniqueInsuranceNames.map((insurance) => (
                    <MenuItem key={insurance} value={insurance}>
                      {insurance}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              {/* Filter for PIT Remarks */}
              <Grid item xs={12} md={3}>
                <Select
                  size="small"
                  value={filter.pitRemarks}
                  onChange={(e) => setFilter((prev) => ({ ...prev, pitRemarks: e.target.value }))}
                  displayEmpty
                  sx={{ width: '100%' }}
                >
                  <MenuItem value="">All PIT Remarks</MenuItem>
                  {uniquePitRemarks.map((remark) => (
                    <MenuItem key={remark} value={remark}>
                      {remark}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              {/* Filter for Text Message */}
              <Grid item xs={12} md={3}>
                <Select
                  size="small"
                  value={filter.textMessage}
                  onChange={(e) => setFilter((prev) => ({ ...prev, textMessage: e.target.value }))}
                  displayEmpty
                  sx={{ width: '100%' }}
                >
                  <MenuItem value="">All Text Messages</MenuItem>
                  {uniqueTextMessages.map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              {/* Filter for Agent Name */}
              <Grid item xs={12} md={3}>
                <Select
                  size="small"
                  value={filter.agentNameForCall}
                  onChange={(e) =>
                    setFilter((prev) => ({ ...prev, agentNameForCall: e.target.value }))
                  }
                  displayEmpty
                  sx={{ width: '100%' }}
                >
                  <MenuItem value="">All Calling Agents</MenuItem>
                  {uniqueAgentNames.map((agent) => (
                    <MenuItem key={agent} value={agent}>
                      {agent}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              {/* Filter for Follow Up Text */}
              <Grid item xs={12} md={3}>
                <Select
                  size="small"
                  value={filter.followUpText}
                  onChange={(e) => setFilter((prev) => ({ ...prev, followUpText: e.target.value }))}
                  displayEmpty
                  sx={{ width: '100%' }}
                >
                  <MenuItem value="">All Follow Up Texts</MenuItem>
                  {uniqueFollowUpTexts.map((text) => (
                    <MenuItem key={text} value={text}>
                      {text}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              {/* Filter for ES Update Required */}
              <Grid item xs={12} md={3}>
                <Select
                  size="small"
                  value={filter.esUpdateRequired}
                  onChange={(e) =>
                    setFilter((prev) => ({ ...prev, esUpdateRequired: e.target.value }))
                  }
                  displayEmpty
                  sx={{ width: '100%' }}
                >
                  <MenuItem value="">All ES Update Required Status</MenuItem>
                  <MenuItem value="YES">Yes</MenuItem>
                  <MenuItem value="NO">No</MenuItem>
                </Select>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Office</TableCell>
                <TableCell>Patient ID</TableCell>
                <TableCell>Patient Name</TableCell>
                <TableCell>Patient DOB</TableCell>
                <TableCell>Subscriber Name</TableCell>
                <TableCell>Prim member ID</TableCell>
                <TableCell>Sec member ID</TableCell>
                <TableCell>SSN</TableCell>
                <TableCell>Insurance Name</TableCell>
                <TableCell>Status of Coverage</TableCell>
                <TableCell>Plan Type</TableCell>
                <TableCell>PIT Remarks</TableCell>
                <TableCell>Text Status</TableCell>
                <TableCell>Agent</TableCell>
                <TableCell>ES Update</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredData && filteredData.length > 0 ? (
                filteredData.map((appointment) => (
                  <TableRow
                    key={appointment.id}
                    onClick={() => handleRowClick(appointment)}
                    sx={{
                      cursor: 'pointer',
                      backgroundColor:
                        appointment.auditDetails && Object.keys(appointment.auditDetails).length > 0
                          ? '#D3FCD2'
                          : appointment.pitDetails && Object.keys(appointment.pitDetails).length > 0
                            ? '#FFF5CC'
                            : appointment.ivDetails && Object.keys(appointment.ivDetails).length > 0
                              ? '#B3ECE5'
                              : 'inherit',
                      '&:hover': {
                        backgroundColor:
                          appointment.auditDetails &&
                          Object.keys(appointment.auditDetails).length > 0
                            ? '#bedd9a'
                            : appointment.pitDetails &&
                                Object.keys(appointment.pitDetails).length > 0
                              ? '#FFE6B3'
                              : appointment.ivDetails &&
                                  Object.keys(appointment.ivDetails).length > 0
                                ? '#A3D1D5'
                                : 'rgba(0, 0, 0, 0.04)',
                      },
                      backgroundColor:
                        appointment.auditDetails && Object.keys(appointment.auditDetails).length > 0
                          ? '#D3FCD2'
                          : appointment.pitDetails && Object.keys(appointment.pitDetails).length > 0
                            ? '#FFF5CC'
                            : appointment.ivDetails && Object.keys(appointment.ivDetails).length > 0
                              ? '#B3ECE5'
                              : 'inherit',
                      '&:hover': {
                        backgroundColor:
                          appointment.auditDetails &&
                          Object.keys(appointment.auditDetails).length > 0
                            ? '#bedd9a'
                            : appointment.pitDetails &&
                                Object.keys(appointment.pitDetails).length > 0
                              ? '#FFE6B3'
                              : appointment.ivDetails &&
                                  Object.keys(appointment.ivDetails).length > 0
                                ? '#A3D1D5'
                                : 'rgba(0, 0, 0, 0.04)',
                      },
                    }}
                  >
                    <TableCell>{appointment.office.officeName}</TableCell>
                    <TableCell>{appointment.patientId}</TableCell>
                    <TableCell>{appointment.patientName}</TableCell>
                    <TableCell>{appointment.patientDOB}</TableCell>
                    <TableCell>{appointment.subscriberName}</TableCell>
                    <TableCell>{appointment.primaryMemberId}</TableCell>
                    <TableCell>{appointment.secMemberId}</TableCell>
                    <TableCell>{appointment.ssn}</TableCell>
                    <TableCell>{appointment.insuranceName}</TableCell>
                    <TableCell>{appointment.ivDetails?.statusOfCoverage || '-'}</TableCell>
                    <TableCell>{appointment.ivDetails?.planType || '-'}</TableCell>
                    <TableCell>{appointment.ivDetails?.planType || '-'}</TableCell>
                    <TableCell>{appointment.pitDetails?.followUpRemarksByPIT || '-'}</TableCell>
                    <TableCell>{appointment.pitDetails?.textMessage || '-'}</TableCell>
                    <TableCell>{appointment.pitDetails?.agentNameForCall || '-'}</TableCell>
                    <TableCell>
                      {appointment.ivDetails?.esUpdateRequiredByPIT === true
                        ? 'Yes'
                        : appointment.ivDetails?.esUpdateRequiredByPIT === false
                          ? 'No'
                          : '-'}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={15} align="center">
                  <TableCell colSpan={15} align="center">
                    No appointments found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[25, 50, 100]}
            rowsPerPageOptions={[25, 50, 100]}
            component="div"
            count={pagination?.total || 0}
            rowsPerPage={pagination?.perPage || 10}
            page={(pagination?.currentPage || 1) - 1}
            onPageChange={(_, newPage) => onPageChange(newPage + 1)}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>
      </Stack>
      <AppointmentDetailModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        appointmentData={selectedAppointment}
      />
    </Box>
  );
};

export default ScheduleAppointmentView;
