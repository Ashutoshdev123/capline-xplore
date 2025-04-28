/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable unused-imports/no-unused-imports */
/* eslint-disable no-unused-vars */
/* eslint-disable no-nested-ternary */
import { format } from 'date-fns';
import enUS from 'date-fns/locale/en-US';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import SearchIcon from '@mui/icons-material/Search';
import CancelIcon from '@mui/icons-material/Cancel';
import ResetIcon from '@mui/icons-material/RestartAlt';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import DialpadRoundedIcon from '@mui/icons-material/DialpadRounded';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  Box,
  Chip,
  Fade,
  Paper,
  Table,
  Stack,
  Badge,
  Select,
  Button,
  Tooltip,
  Divider,
  Collapse,
  TableRow,
  MenuItem,
  Skeleton,
  TableBody,
  TableCell,
  TableHead,
  Accordion,
  Typography,
  IconButton,
  Breadcrumbs,
  TableContainer,
  TablePagination,
  CircularProgress,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';

import { PIT_GT_ACTIONS } from 'src/redux/pit-guided-tool/action';

const GTAdminView = () => {
  const [filter, setFilter] = useState({
    associateId: '',
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: format(new Date(), 'yyyy-MM-dd'),
  });

  const [expandedRow, setExpandedRow] = useState(null);
  const [uniqueAssociates, setUniqueAssociates] = useState([]);
  const [allAssociates, setAllAssociates] = useState([]);
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const dispatch = useDispatch();

  // Use safe destructuring with defaults
  const pitGtState = useSelector((state) => state.pitGtReducer) || {};
  const session = pitGtState.session || [];
  const response = pitGtState.response || [];
  const loading = pitGtState.loading || false;
  const error = pitGtState.error || null;
  const pagination = pitGtState.pagination || {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  };

  // Initial data fetch on component mount
  useEffect(() => {
    dispatch({
      type: PIT_GT_ACTIONS.GET_SESSION,
      payload: {
        queryParams: {
          page: 1,
          perPage: 10,
        },
      },
    });
  }, [dispatch]);

  // Extract unique associates whenever session data changes
  useEffect(() => {
    if (session && session.length > 0) {
      const associates = [];
      const associateIds = new Set();

      session.forEach((item) => {
        if (item.associate && item.associate.uuid) {
          const associateUuid = item.associate.uuid;

          if (!associateIds.has(associateUuid)) {
            associateIds.add(associateUuid);

            associates.push({
              id: associateUuid,
              name: item.associate.name || 'Unknown',
            });
          }
        }
      });

      // Set uniqueAssociates for current view
      setUniqueAssociates(associates);

      // Only update allAssociates if it's empty (first load)
      if (allAssociates.length === 0 && associates.length > 0) {
        setAllAssociates(associates);
      }
    }
  }, [session, allAssociates]);

  // Fetch sessions data when search button is clicked
  const fetchSessions = () => {
    setIsSearching(true);
    dispatch({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: { loading: true, error: null },
    });

    dispatch({
      type: PIT_GT_ACTIONS.GET_SESSION,
      payload: {
        queryParams: {
          associateId: filter.associateId,
          startDate: filter.startDate,
          endDate: filter.endDate,
          page: pagination.currentPage || 1,
          perPage: pagination.perPage || 10,
        },
      },
    });

    // Reset search animation after a delay
    setTimeout(() => {
      setIsSearching(false);
    }, 1000);
  };

  const handleRowClick = (sessionId) => {
    if (expandedRow === sessionId) {
      setExpandedRow(null);
    } else {
      setExpandedRow(sessionId);

      // Set loading state for responses
      dispatch({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: { responseLoading: true },
      });

      // Fetch the session responses
      dispatch({
        type: PIT_GT_ACTIONS.GET_RESPONSE_BY_SESSION,
        payload: {
          sessionId,
        },
      });
    }
  };

  const handleChangeRowsPerPage = (event) => {
    const newPerPage = parseInt(event.target.value, 10);
    dispatch({
      type: PIT_GT_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: 1,
          perPage: newPerPage,
        },
      },
    });
    fetchSessions();
  };

  const onPageChange = (page) => {
    dispatch({
      type: PIT_GT_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: page,
        },
      },
    });
    fetchSessions();
  };

  const resetFilters = () => {
    setFilter({
      associateId: '',
      startDate: format(new Date(), 'yyyy-MM-dd'),
      endDate: format(new Date(), 'yyyy-MM-dd'),
    });
    setExpandedRow(null);
  };

  // Function to get status chip color
  const getStatusChip = (status) => {
    switch (status) {
      case 'completed':
        return <Chip label="Completed" color="success" size="small" />;
      case 'in-progress':
        return <Chip label="In Progress" color="primary" size="small" />;
      default:
        return <Chip label="Abandoned" color="error" size="small" />;
    }
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        {/* Header & Breadcrumbs */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            backgroundColor: 'primary.light',
            color: 'primary.contrastText',
            borderRadius: 2,
          }}
        >
          <Stack spacing={1}>
            <Breadcrumbs separator="›" aria-label="breadcrumb">
              <Typography
                variant="body2"
                color="inherit"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <DashboardIcon sx={{ mr: 0.5 }} fontSize="small" />
                Dashboard
              </Typography>
              <Typography variant="body2" color="inherit" fontWeight="bold">
                Guided Tool Admin
              </Typography>
            </Breadcrumbs>

            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h4" fontWeight="bold">
                Guided Tool Admin View
              </Typography>
              <Tooltip title="Toggle Filters">
                <IconButton
                  color="inherit"
                  onClick={() => setFiltersVisible(!filtersVisible)}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
                  }}
                >
                  <FilterAltIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Paper>

        {/* Filters */}
        <Collapse in={filtersVisible} timeout="auto">
          <Paper
            elevation={1}
            sx={{
              p: 2,
              borderRadius: 2,
              transition: 'all 0.3s',
              '&:hover': { boxShadow: 3 },
            }}
          >
            <Stack spacing={2}>
              <Typography variant="h6">Filter Sessions</Typography>

              <Stack
                direction="row"
                spacing={2}
                sx={{
                  flexWrap: { xs: 'wrap', md: 'nowrap' },
                  gap: 1,
                }}
              >
                <Box sx={{ width: { xs: '100%', sm: '12rem' } }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <PersonOutlineIcon fontSize="small" color="primary" />
                    <Typography variant="subtitle2">Associate</Typography>
                  </Stack>
                  <Select
                    size="small"
                    value={filter.associateId}
                    onChange={(e) =>
                      setFilter((prev) => ({ ...prev, associateId: e.target.value }))
                    }
                    sx={{
                      width: '100%',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'primary.light',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'primary.main',
                      },
                    }}
                    displayEmpty
                  >
                    <MenuItem value="">All Associates</MenuItem>
                    {allAssociates.map((associate) => (
                      <MenuItem key={associate.id} value={associate.id}>
                        {associate.name}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>

                <Box sx={{ width: { xs: '100%', sm: '12rem' } }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <CalendarTodayIcon fontSize="small" color="primary" />
                    <Typography variant="subtitle2">Start Date</Typography>
                  </Stack>
                  <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enUS}>
                    <DatePicker
                      format="MM/dd/yyyy"
                      value={filter.startDate ? new Date(filter.startDate) : null}
                      onChange={(newDate) => {
                        setFilter((prev) => ({
                          ...prev,
                          startDate: newDate ? format(newDate, 'yyyy-MM-dd') : '',
                        }));
                      }}
                      slotProps={{
                        textField: {
                          size: 'small',
                          fullWidth: true,
                          sx: {
                            width: '100%',
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'primary.light',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'primary.main',
                            },
                          },
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Box>

                <Box sx={{ width: { xs: '100%', sm: '12rem' } }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <CalendarTodayIcon fontSize="small" color="primary" />
                    <Typography variant="subtitle2">End Date</Typography>
                  </Stack>
                  <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enUS}>
                    <DatePicker
                      format="MM/dd/yyyy"
                      value={filter.endDate ? new Date(filter.endDate) : null}
                      onChange={(newDate) => {
                        setFilter((prev) => ({
                          ...prev,
                          endDate: newDate ? format(newDate, 'yyyy-MM-dd') : '',
                        }));
                      }}
                      slotProps={{
                        textField: {
                          size: 'small',
                          fullWidth: true,
                          sx: {
                            width: '100%',
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'primary.light',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'primary.main',
                            },
                          },
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Box>

                <Stack
                  direction={{ xs: 'row', md: 'column' }}
                  spacing={1}
                  justifyContent="flex-end"
                  sx={{
                    ml: { xs: 0, md: 'auto' },
                    mt: { xs: 2, md: 'auto' },
                    width: { xs: '100%', md: 'auto' },
                  }}
                >
                  <Button
                    variant="contained"
                    onClick={fetchSessions}
                    startIcon={
                      isSearching ? <CircularProgress size={20} color="inherit" /> : <SearchIcon />
                    }
                    disabled={isSearching}
                    sx={{
                      minWidth: '120px',
                      boxShadow: 2,
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: 4,
                      },
                    }}
                  >
                    {isSearching ? 'Searching...' : 'Search'}
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={resetFilters}
                    startIcon={<ResetIcon />}
                    sx={{
                      minWidth: '120px',
                      transition: 'all 0.3s',
                      '&:hover': { bgcolor: 'error.light', color: 'error.contrastText' },
                    }}
                  >
                    Reset
                  </Button>
                </Stack>
              </Stack>
            </Stack>
          </Paper>
        </Collapse>

        {/* Table */}
        <Paper
          elevation={2}
          sx={{
            borderRadius: 2,
            overflow: 'hidden',
            transition: 'all 0.3s',
            '&:hover': { boxShadow: 4 },
          }}
        >
          {loading && !isSearching ? (
            <Box sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Skeleton variant="rectangular" height={40} />
                <Skeleton variant="rectangular" height={53} />
                <Skeleton variant="rectangular" height={53} />
                <Skeleton variant="rectangular" height={53} />
                <Skeleton variant="rectangular" height={40} />
              </Stack>
            </Box>
          ) : error ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="error" variant="h6">
                {error}
              </Typography>
              <Button variant="outlined" color="primary" onClick={fetchSessions} sx={{ mt: 2 }}>
                Try Again
              </Button>
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: 'grey.100' }}>
                  <TableRow>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <PersonOutlineIcon fontSize="small" color="primary" />
                        <Typography fontWeight="bold">Associate Name</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <LocalHospitalIcon fontSize="small" color="primary" />
                        <Typography fontWeight="bold">Patient Name</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <DialpadRoundedIcon fontSize="small" color="primary" />
                        <Typography fontWeight="bold">Phone</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <BusinessRoundedIcon fontSize="small" color="primary" />
                        <Typography fontWeight="bold">Office</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <CalendarMonthRoundedIcon fontSize="small" color="primary" />
                        <Typography fontWeight="bold">Date</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <AutorenewRoundedIcon fontSize="small" color="primary" />
                        <Typography fontWeight="bold">Status</Typography>
                      </Stack>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {session && session.length > 0 ? (
                    session.map((row) => (
                      <React.Fragment key={row.uuid || row.id}>
                        <TableRow
                          onClick={() => handleRowClick(row.uuid)}
                          sx={{
                            cursor: 'pointer',
                            backgroundColor:
                              expandedRow === row.uuid ? 'rgba(25, 118, 210, 0.08)' : 'inherit',
                            transition: 'background-color 0.3s',
                            '&:hover': {
                              backgroundColor: 'rgba(25, 118, 210, 0.12)',
                            },
                          }}
                        >
                          <TableCell>
                            <Tooltip title="Click to see session details" arrow>
                              <Typography
                                sx={{ fontWeight: expandedRow === row.uuid ? 'bold' : 'normal' }}
                              >
                                {row.associate?.name || '-'}
                              </Typography>
                            </Tooltip>
                          </TableCell>
                          <TableCell>{row.patient?.name || '-'}</TableCell>
                          <TableCell>{row.patient?.number || '-'}</TableCell>
                          <TableCell>{row.patient?.office?.officeName || '-'}</TableCell>
                          <TableCell>
                            {row.createdAt ? (
                              <Tooltip
                                title={format(new Date(row.createdAt), 'MM/dd/yyyy HH:mm:ss')}
                                arrow
                              >
                                <Typography>
                                  {format(new Date(row.createdAt), 'MM/dd/yyyy')}
                                </Typography>
                              </Tooltip>
                            ) : (
                              '-'
                            )}
                          </TableCell>
                          <TableCell align="center">{getStatusChip(row.callStatus)}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell colSpan={6} sx={{ padding: 0, border: 0 }}>
                            <Collapse
                              in={expandedRow === row.uuid}
                              timeout="auto"
                              unmountOnExit
                              easing="cubic-bezier(0.4, 0, 0.2, 1)"
                            >
                              <Box
                                sx={{
                                  py: 2,
                                  px: 3,
                                  backgroundColor: 'rgba(25, 118, 210, 0.04)',
                                  transform: 'translateY(0)',
                                  animation:
                                    expandedRow === row.uuid ? 'fadeIn 0.3s ease-out' : 'none',
                                  '@keyframes fadeIn': {
                                    '0%': {
                                      opacity: 0.7,
                                      transform: 'translateY(-10px)',
                                    },
                                    '100%': {
                                      opacity: 1,
                                      transform: 'translateY(0)',
                                    },
                                  },
                                }}
                              >
                                <Stack spacing={1}>
                                  <Typography variant="h6" color="primary" gutterBottom>
                                    Session Details
                                  </Typography>

                                  <Stack
                                    direction={{ xs: 'column', sm: 'row' }}
                                    spacing={2}
                                    sx={{ mb: 2 }}
                                  >
                                    <Box>
                                      <Typography variant="subtitle2" color="text.secondary">
                                        Patient Type
                                      </Typography>
                                      <Typography variant="body2">
                                        {row.patientType || '-'}
                                      </Typography>
                                    </Box>
                                    <Box>
                                      <Typography variant="subtitle2" color="text.secondary">
                                        Start Time
                                      </Typography>
                                      <Typography variant="body2">
                                        {row.startTime
                                          ? format(new Date(row.startTime), 'MM/dd/yyyy HH:mm:ss')
                                          : '-'}
                                      </Typography>
                                    </Box>
                                    <Box>
                                      <Typography variant="subtitle2" color="text.secondary">
                                        End Time
                                      </Typography>
                                      <Typography variant="body2">
                                        {row.endTime
                                          ? format(new Date(row.endTime), 'MM/dd/yyyy HH:mm:ss')
                                          : '-'}
                                      </Typography>
                                    </Box>

                                    {/* Add Abort Reason section for abandoned calls */}
                                    {row.callStatus === 'abandoned' && row.abortReason && (
                                      <Box>
                                        <Typography
                                          variant="subtitle2"
                                          color="error"
                                          sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 0.5,
                                          }}
                                        >
                                          <CancelIcon fontSize="small" />
                                          Abort Reason
                                        </Typography>
                                        <Paper
                                          elevation={0}
                                          sx={{
                                            p: 0.5,
                                            mt: 0.5,
                                            backgroundColor: 'error.lighter',
                                            borderLeft: '3px solid',
                                            borderColor: 'error.main',
                                            borderRadius: 1,
                                            maxWidth: '500px',
                                          }}
                                        >
                                          <Typography
                                            variant="body2"
                                            color="error.dark"
                                            sx={{ whiteSpace: 'pre-wrap' }}
                                          >
                                            {row.abortReason}
                                          </Typography>
                                        </Paper>
                                      </Box>
                                    )}
                                  </Stack>

                                  <Typography variant="h6" color="primary" gutterBottom>
                                    Responses
                                  </Typography>

                                  {pitGtState.responseLoading ? (
                                    <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
                                      <CircularProgress />
                                    </Box>
                                  ) : (
                                    <TableContainer
                                      component={Paper}
                                      elevation={0}
                                      sx={{ bgcolor: 'transparent' }}
                                    >
                                      <Table size="small">
                                        <TableHead sx={{ bgcolor: 'white' }}>
                                          <TableRow>
                                            <TableCell sx={{ fontWeight: 'bold' }}>
                                              Question
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>
                                              Response
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>
                                              Response Time
                                            </TableCell>
                                          </TableRow>
                                        </TableHead>
                                        <TableBody>
                                          {response && response.length > 0 ? (
                                            response.map((resp) => (
                                              <TableRow key={resp.id} hover>
                                                <TableCell>{resp.question?.text || '-'}</TableCell>
                                                <TableCell sx={{ whiteSpace: 'pre-wrap' }}>
                                                  {resp.textResponse || resp.option?.text || '-'}
                                                </TableCell>
                                                <TableCell>
                                                  {resp.responseTime
                                                    ? format(
                                                        new Date(resp.responseTime),
                                                        'MM/dd/yyyy HH:mm:ss'
                                                      )
                                                    : '-'}
                                                </TableCell>
                                              </TableRow>
                                            ))
                                          ) : (
                                            <TableRow>
                                              <TableCell colSpan={3} align="center">
                                                <Typography variant="body2" color="text.secondary">
                                                  No responses found
                                                </Typography>
                                              </TableCell>
                                            </TableRow>
                                          )}
                                        </TableBody>
                                      </Table>
                                    </TableContainer>
                                  )}
                                </Stack>
                              </Box>
                            </Collapse>
                          </TableCell>
                        </TableRow>
                      </React.Fragment>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                        <Stack spacing={1} alignItems="center">
                          <SearchIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
                          <Typography variant="body1" color="text.secondary">
                            No sessions found
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Try adjusting your filters
                          </Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              <TablePagination
                rowsPerPageOptions={[10, 25, 50]}
                component="div"
                count={pagination?.total || 0}
                rowsPerPage={pagination?.perPage || 10}
                page={(pagination?.currentPage || 1) - 1}
                onPageChange={(_, newPage) => onPageChange(newPage + 1)}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{
                  borderTop: '1px solid',
                  borderColor: 'divider',
                }}
              />
            </TableContainer>
          )}
        </Paper>
      </Stack>
    </Box>
  );
};

export default GTAdminView;
