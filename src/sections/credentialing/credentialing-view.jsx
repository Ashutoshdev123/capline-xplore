/* eslint-disable react-hooks/exhaustive-deps */
import { format } from 'timeago.js';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import SheetIcon from '@mui/icons-material/ListAlt';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/AddCircleOutline';
import {
  Box,
  Tab,
  Chip,
  Tabs,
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
  const [tab, setTab] = useState(0);
  const [status, setStatus] = useState('');
  const [clientType, setClientType] = useState('');
  const [query, setQuery] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, client: null });
  const queryDebounceValue = useDebounce(query, 500);

  const dispatch = useDispatch();
  const { clients, pagination } = useSelector((state) => state.credentialingReducer);

  const getFilteredClients = () => {
    let filtered = [...clients];
    if (status) {
      filtered = filtered.filter((client) => client.status === parseInt(status, 10));
    }
    if (clientType) {
      filtered = filtered.filter((client) => client.clientType === clientType);
    }
    return filtered;
  };

  const getStatusCount = (statusValue) =>
    clients.filter((client) => client.status === statusValue).length;

  const fetchClients = () => {
    dispatch({
      type: CREDENTIALING_ACTIONS.GET_ALL_CLIENTS,
      payload: {
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
          query: queryDebounceValue,
          status,
          clientType,
        },
      },
    });
  };

  useEffect(() => {
    fetchClients();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue, status, clientType]);

  const handleUpdateClient = (client) => {
    setUpdateModalConfig({
      open: true,
      client,
    });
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

  const handleTabChange = (_, newValue) => {
    setTab(newValue);
    switch (newValue) {
      case 0: // All
        setStatus('');
        break;
      case 1: // Active
        setStatus('1');
        break;
      case 2: // Inactive
        setStatus('0');
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    dispatch({
      type: CREDENTIALING_ACTIONS.GET_ALL_CLIENTS,
      payload: {
        queryParams: {
          perPage: 10,
          page: 1,
        },
      },
    });
  }, []);

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Credentialing</Typography>
          <Button
            variant="contained"
            onClick={() => setCreateModalOpen(true)}
            startIcon={<AddIcon />}
          >
            Add Client
          </Button>
        </Stack>

        {/* Tabs */}
        <Box className="border-b">
          <Tabs value={tab} onChange={handleTabChange}>
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  All <Chip size="small" label={clients?.length || 0} />
                </Box>
              }
            />
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  Active <Chip size="small" label={getStatusCount(1)} color="success" />
                </Box>
              }
            />
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  Inactive <Chip size="small" label={getStatusCount(0)} color="default" />
                </Box>
              }
            />
          </Tabs>
        </Box>

        {/* Filters */}
        <Stack direction="row" spacing={2}>
          <Select
            size="small"
            value={clientType}
            onChange={(e) => setClientType(e.target.value)}
            className="w-48"
            displayEmpty
          >
            <MenuItem value="">All Types</MenuItem>
            <MenuItem value="NEW">New</MenuItem>
            <MenuItem value="EXISTING">Existing</MenuItem>
          </Select>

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
        </Stack>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Client ID</TableCell>
                <TableCell>Client Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Office</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Agent</TableCell>
                <TableCell>Added</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {getFilteredClients().map((client) => (
                <TableRow key={client.id}>
                  <TableCell>{client.clientId}</TableCell>
                  <TableCell>{client.clientName}</TableCell>
                  <TableCell>{client.to.join(', ')}</TableCell>
                  <TableCell>{client.officeName}</TableCell>
                  <TableCell>
                    <Chip
                      label={client.clientType}
                      color={client.clientType === 'NEW' ? 'info' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{client.agentName}</TableCell>
                  <TableCell>{format(client.createdAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label={client.status === 1 ? 'Active' : 'Inactive'}
                      color={client.status === 1 ? 'success' : 'default'}
                      size="small"
                    />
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
              {getFilteredClients().length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center">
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
