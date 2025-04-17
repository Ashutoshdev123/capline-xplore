/* eslint-disable react-hooks/exhaustive-deps */
import { format } from 'date-fns';
import enUS from 'date-fns/locale/en-US';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import SearchIcon from '@mui/icons-material/Search';
import ResetIcon from '@mui/icons-material/RestartAlt';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  Box,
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
  Accordion,
  Typography,
  TableContainer,
  TablePagination,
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

  const dispatch = useDispatch();

  // Use safe destructuring with defaults
  const pitGtState = useSelector((state) => state.pitGtReducer) || {};
  const session = pitGtState.session || [];
  const response = pitGtState.response || [];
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
  }, []);

  // Extract unique associates whenever session data changes
  useEffect(() => {
    if (session && session.length > 0) {
      const associates = [];
      const associateIds = new Set();

      session.forEach((item) => {
        if (item.associate && item.associate.id && !associateIds.has(item.associate.id)) {
          associateIds.add(item.associate.id);
          associates.push(item.associate);
        }
      });

      setUniqueAssociates(associates);
    }
  }, [session]);

  // Fetch sessions data when search button is clicked
  const fetchSessions = () => {
    console.log('Dispatching GET_SESSION action');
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
    console.log('Action dispatched');
  };

  const handleRowClick = (sessionId) => {
    if (expandedRow === sessionId) {
      setExpandedRow(null);
    } else {
      setExpandedRow(sessionId);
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

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Guided Tool Admin View</Typography>
        </Stack>

        {/* Filters */}
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Box sx={{ width: '12rem' }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              Associate
            </Typography>
            <Select
              size="small"
              value={filter.associateId}
              onChange={(e) => setFilter((prev) => ({ ...prev, associateId: e.target.value }))}
              sx={{ width: '100%' }}
              displayEmpty
            >
              <MenuItem value="">All Associates</MenuItem>
              {uniqueAssociates.map((associate) => (
                <MenuItem key={associate.id} value={associate.id}>
                  {associate.name}
                </MenuItem>
              ))}
            </Select>
          </Box>

          <Box sx={{ width: '12rem' }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              Start Date
            </Typography>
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
                    sx: { width: '100%' },
                  },
                }}
              />
            </LocalizationProvider>
          </Box>

          <Box sx={{ width: '12rem' }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              End Date
            </Typography>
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
                    sx: { width: '100%' },
                  },
                }}
              />
            </LocalizationProvider>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Button variant="contained" onClick={fetchSessions} startIcon={<SearchIcon />}>
              Search
            </Button>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Button variant="outlined" onClick={resetFilters} startIcon={<ResetIcon />}>
              Reset
            </Button>
          </Box>
        </Stack>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Associate Name</TableCell>
                <TableCell>Patient Name</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Office</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {session && session.length > 0 ? (
                session.map((row) => (
                  <React.Fragment key={row.uuid || row.uuid}>
                    <TableRow
                      onClick={() => handleRowClick(row.uuid)}
                      sx={{
                        cursor: 'pointer',
                        backgroundColor: expandedRow === row.uuid ? '#f5f5f5' : 'inherit',
                        '&:hover': {
                          backgroundColor: '#f0f0f0',
                        },
                      }}
                    >
                      <TableCell>{row.associate?.name || '-'}</TableCell>
                      <TableCell>{row.patient?.name || '-'}</TableCell>
                      <TableCell>{row.patient?.number || '-'}</TableCell>
                      <TableCell>{row.patient?.office?.officeName || '-'}</TableCell>
                      <TableCell>
                        {row.createdAt ? format(new Date(row.createdAt), 'MM/dd/yyyy') : '-'}
                      </TableCell>
                    </TableRow>
                    {expandedRow === row.uuid && (
                      <TableRow>
                        <TableCell colSpan={5} sx={{ padding: 0 }}>
                          <Accordion expanded>
                            <AccordionSummary
                              expandIcon={<ExpandMoreIcon />}
                              aria-controls="panel-content"
                              id="panel-header"
                            >
                              <Typography>Session Responses</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                              <Table size="small">
                                <TableHead>
                                  <TableRow>
                                    <TableCell>Question</TableCell>
                                    <TableCell>Response</TableCell>
                                    <TableCell>Response Time</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {response && response.length > 0 ? (
                                    response.map((resp) => (
                                      <TableRow key={resp.id}>
                                        <TableCell>{resp.question?.text || '-'}</TableCell>
                                        <TableCell>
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
                                        No responses found
                                      </TableCell>
                                    </TableRow>
                                  )}
                                </TableBody>
                              </Table>
                            </AccordionDetails>
                          </Accordion>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No sessions found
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
          />
        </TableContainer>
      </Stack>
    </Box>
  );
};

export default GTAdminView;
