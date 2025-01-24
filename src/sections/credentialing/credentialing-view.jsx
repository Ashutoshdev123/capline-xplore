/* eslint-disable react-hooks/exhaustive-deps */
import { format } from 'date-fns';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import SheetIcon from '@mui/icons-material/ListAlt';
import SearchIcon from '@mui/icons-material/Search';
import ResetIcon from '@mui/icons-material/RestartAlt';
import AddIcon from '@mui/icons-material/AddCircleOutline';
import {
  Box,
  Chip,
  Paper,
  Table,
  Stack,
  Select,
  Button,
  TableRow,
  MenuItem,
  Checkbox,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  IconButton,
  Typography,
  TableContainer,
  InputAdornment,
  TablePagination,
} from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { CREDENTIALING_ACTIONS } from 'src/redux/credentialing/action';

import CreateClientModal from './create-client';
import UpdateClientModal from './update-client';

const CredentialingView = () => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [filter, setFilter] = useState({
    agentName: '',
    status: 2,
    lastReportSent: '',
  });

  const [query, setQuery] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, client: null });
  const queryDebounceValue = useDebounce(query, 500);

  const dispatch = useDispatch();
  const { clients, pagination, agents } = useSelector((state) => state.credentialingReducer);

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedRows(clients.map((client) => client.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const fetchClients = () => {
    dispatch({
      type: CREDENTIALING_ACTIONS.GET_ALL_CLIENTS,
      payload: {
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
          query: queryDebounceValue,
          agentName: filter.agentName?.length ? filter.agentName : undefined,
          status: filter?.status < 2 ? filter.status : undefined,
          lastReportSent: filter.lastReportSent?.length ? filter.lastReportSent : undefined,
        },
      },
    });
  };

  const fetchAgentsList = () => {
    dispatch({
      type: CREDENTIALING_ACTIONS.GET_AGENTS,
      payload: {},
    });
  };

  useEffect(() => {
    fetchAgentsList();
  }, []);

  useEffect(() => {
    fetchClients();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue, filter]);

  const handleUpdateClient = (client) => {
    setUpdateModalConfig({
      open: true,
      client,
    });
  };

  const sendReport = () => {
    dispatch({
      type: CREDENTIALING_ACTIONS.SEND_REPORT,
      payload: {
        body: {
          ids: selectedRows,
        },
        cb: () => {
          setSelectedRows([]);
          fetchClients();
        },
      },
    });
    console.log(selectedRows);
  };

  const handleCloseUpdateModal = () => {
    setUpdateModalConfig({
      open: false,
      client: null,
    });
  };

  const onChangeRowsPerPage = (perPage) => {
    dispatch({
      type: CREDENTIALING_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          perPage,
          currentPage: 1,
        },
      },
    });
  };

  const onPageChange = (page) => {
    dispatch({
      type: CREDENTIALING_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: page,
        },
      },
    });
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Credentialing</Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" disabled={selectedRows.length === 0} onClick={sendReport}>
              Send Report ({selectedRows.length})
            </Button>
            <Button
              variant="contained"
              onClick={() => setCreateModalOpen(true)}
              startIcon={<AddIcon />}
            >
              Add Client
            </Button>
          </Stack>
        </Stack>

        {/* Filters */}
        <Stack direction="row" spacing={2}>
          <Select
            size="small"
            value={filter.agentName}
            onChange={(e) => setFilter((prev) => ({ ...prev, agentName: e.target.value }))}
            sx={{ width: '12rem' }}
            displayEmpty
          >
            {filter.agentName ? (
              <MenuItem value="">All</MenuItem>
            ) : (
              <MenuItem value="">Select Agent</MenuItem>
            )}
            {agents?.map((agent) => (
              <MenuItem
                key={agent.agentName}
                sx={{ textTransform: 'capitalize' }}
                value={agent?.agentName}
              >
                {agent?.agentName}
              </MenuItem>
            ))}
          </Select>

          <Select
            size="small"
            value={filter.status}
            onChange={(e) => setFilter((prev) => ({ ...prev, status: e.target.value }))}
            sx={{ width: '8rem' }}
            displayEmpty
          >
            {filter.status ? (
              <MenuItem value={2}>All</MenuItem>
            ) : (
              <MenuItem value={2}>Select Status</MenuItem>
            )}
            <MenuItem sx={{ textTransform: 'capitalize' }} value={1}>
              Active
            </MenuItem>
            <MenuItem sx={{ textTransform: 'capitalize' }} value={0}>
              Inactive
            </MenuItem>
          </Select>

          <TextField
            type="date"
            size="small"
            label="Last Report Date"
            value={filter.lastReportSent}
            onChange={(e) => setFilter((prev) => ({ ...prev, lastReportSent: e.target.value }))}
            sx={{ width: '12rem' }}
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            size="small"
            placeholder="Search by name, email or ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ width: 300 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          <Button
            variant="contained"
            onClick={() => setFilter({ agentName: '', status: 2, lastReportSent: '' })}
          >
            <ResetIcon />
            Reset
          </Button>
        </Stack>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={clients.length > 0 && selectedRows.length === clients.length}
                    indeterminate={selectedRows.length > 0 && selectedRows.length < clients.length}
                    onChange={handleSelectAll}
                  />
                </TableCell>
                <TableCell sx={{ width: 150, whiteSpace: 'nowrap' }}>Office</TableCell>
                <TableCell sx={{ width: 200, whiteSpace: 'nowrap' }}>Client Name</TableCell>
                <TableCell sx={{ width: 250, whiteSpace: 'nowrap' }}>Email</TableCell>
                <TableCell sx={{ width: 120, whiteSpace: 'nowrap' }}>Client ID</TableCell>
                <TableCell sx={{ width: 150, whiteSpace: 'nowrap' }}>Agent</TableCell>
                <TableCell sx={{ width: 100 }}>Status</TableCell>
                <TableCell sx={{ width: 150 }}>Last Report Sent On</TableCell>
                <TableCell sx={{ width: 100 }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clients?.map((client) => (
                <TableRow key={client.id}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedRows.includes(client.id)}
                      onChange={() => handleSelectRow(client.id)}
                    />
                  </TableCell>
                  <TableCell
                    sx={{
                      maxWidth: 150,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {client.officeName}
                  </TableCell>
                  <TableCell
                    sx={{
                      maxWidth: 200,
                      whiteSpace: 'normal',
                      wordBreak: 'break-word',
                    }}
                  >
                    {client.clientName}
                  </TableCell>
                  <TableCell
                    sx={{
                      maxWidth: 250,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {client?.to?.join(', ')}
                  </TableCell>
                  <TableCell sx={{ maxWidth: 120 }}>{client.clientId}</TableCell>
                  <TableCell
                    sx={{
                      maxWidth: 150,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {client.agentName}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={client.status === 1 ? 'Active' : 'Inactive'}
                      color={client.status === 1 ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell sx={{ fontWeight: '700' }}>
                    {client?.lastReportSent === 'NA'
                      ? 'NA'
                      : format(new Date(client?.lastReportSent), 'MMM dd, yyyy')}
                  </TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <IconButton
                        size="small"
                        onClick={() => handleUpdateClient(client)}
                        color="primary"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        disabled={client.sheetURL === 'NA'}
                        size="small"
                        onClick={() => window.open(client.sheetURL, '_blank')}
                        color="primary"
                      >
                        <SheetIcon />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
              {clients.length === 0 && (
                <TableRow>
                  <TableCell colSpan={10} align="center">
                    <Typography variant="body2" sx={{ py: 3 }}>
                      No records found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={pagination?.total || 0}
            rowsPerPage={pagination?.perPage || 10}
            page={(pagination?.currentPage || 1) - 1}
            onPageChange={(_, newPage) => onPageChange(newPage + 1)}
            onRowsPerPageChange={(e) => onChangeRowsPerPage(parseInt(e.target.value, 10))}
          />
        </TableContainer>
      </Stack>

      <CreateClientModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        refetch={fetchClients}
      />

      <UpdateClientModal
        open={updateModalConfig.open}
        onClose={handleCloseUpdateModal}
        client={updateModalConfig.client}
        refetch={fetchClients}
      />
    </Box>
  );
};

export default CredentialingView;
