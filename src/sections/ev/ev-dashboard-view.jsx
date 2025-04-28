/* eslint-disable no-nested-ternary */
/* eslint-disable react-hooks/exhaustive-deps */

import PropTypes from 'prop-types';
import { format } from 'timeago.js';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useTheme } from '@mui/material/styles';
import EditIcon from '@mui/icons-material/Edit';
import SheetIcon from '@mui/icons-material/ListAlt';
import SearchIcon from '@mui/icons-material/Search';
import DeleteIcon from '@mui/icons-material/Delete';
import FailedIcon from '@mui/icons-material/Cancel';
import VerifiedIcon from '@mui/icons-material/DoneAll';
import AddIcon from '@mui/icons-material/AddCircleOutline';
import {
  Box,
  Tab,
  Tabs,
  Chip,
  Paper,
  Table,
  Stack,
  Dialog,
  Button,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  IconButton,
  Typography,
  DialogTitle,
  DialogActions,
  DialogContent,
  TableContainer,
  InputAdornment,
  TablePagination,
  DialogContentText,
} from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { EV_ACTIONS } from 'src/redux/ev/action';

import CreateEvClient from './create-ev-client';
import UpdateEvClient from './update-ev-client';

const TabPanel = ({ children, value, index, ...other }) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`ev-tabpanel-${index}`}
    aria-labelledby={`ev-tab-${index}`}
    {...other}
  >
    {value === index && <Box>{children}</Box>}
  </div>
);

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

const EvDashboardView = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  const [tab, setTab] = useState(0);
  const [status, setStatus] = useState('');
  const [query, setQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, client: null });

  const { clients, pagination } = useSelector((state) => state.evReducer);
  const queryDebounceValue = useDebounce(query, 500);

  const getStatusCount = (statusValue) =>
    clients.filter((client) => client.status === statusValue).length;

  const fetchClients = () => {
    dispatch({
      type: EV_ACTIONS.GET_ALL_CLIENTS,
      payload: {
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
          query: queryDebounceValue,
          status,
        },
      },
    });
  };

  useEffect(() => {
    fetchClients();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue, status]);

  const handleDelete = () => {
    dispatch({
      type: EV_ACTIONS.DELETE_CLIENT,
      payload: {
        queryParams: { id: deleteDialog.id },
        onSuccess: () => {
          setDeleteDialog({ open: false, id: null });
          fetchClients();
        },
      },
    });
  };

  const handlePageChange = (_, page) => {
    dispatch({
      type: EV_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: page + 1,
        },
      },
    });
  };

  const handleTabChange = (_, newValue) => {
    setTab(newValue);
    setStatus(newValue === 0 ? '' : newValue === 1 ? '1' : '0');
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">EV Clients</Typography>
          <Button
            variant="contained"
            onClick={() => setCreateModalOpen(true)}
            startIcon={<AddIcon />}
            className="normal-case"
          >
            Add Client
          </Button>
        </Stack>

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

        <Stack direction="row" spacing={2}>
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

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Verified</TableCell>
                <TableCell>Office</TableCell>
                <TableCell>Added</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell>{client.clientId}</TableCell>
                  <TableCell sx={{ textTransform: 'capitalize' }}>{client.clientName}</TableCell>
                  <TableCell>{client.clientEmail}</TableCell>
                  <TableCell sx={{ paddingLeft: '24px' }}>
                    {client.isEmailVerified ? (
                      <VerifiedIcon sx={{ color: 'green' }} />
                    ) : (
                      isDarkMode ? (
                        <FailedIcon color="error" />
                      ) : (
                        <FailedIcon sx={{ color: 'red' }} />
                      )
                    )}
                  </TableCell>
                  <TableCell sx={{ textTransform: 'uppercase' }}>{client.officeName}</TableCell>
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
                        onClick={() => setUpdateModalConfig({ open: true, client })}
                        color="primary"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => window.open(client.sheetURL, '_blank')}
                        color="primary"
                        disabled={!client.sheetURL}
                      >
                        <SheetIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => setDeleteDialog({ open: true, id: client.id })}
                        color="error"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
              {clients.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">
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
            onPageChange={handlePageChange}
            onRowsPerPageChange={(e) =>
              dispatch({
                type: EV_ACTIONS.UPDATE_PAGINATION,
                payload: {
                  pagination: {
                    ...pagination,
                    perPage: parseInt(e.target.value, 10),
                    currentPage: 1,
                  },
                },
              })
            }
          />
        </TableContainer>
      </Stack>

      <CreateEvClient
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        refetch={fetchClients}
      />

      <UpdateEvClient
        open={updateModalConfig.open}
        onClose={() => setUpdateModalConfig({ open: false, client: null })}
        client={updateModalConfig.client}
        refetch={fetchClients}
      />

      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, id: null })}
        PaperProps={{ className: 'rounded-lg' }}
      >
        <DialogTitle className="bg-red-50">
          <Box className="flex items-center gap-2 text-red-600">
            <DeleteIcon />
            <Typography variant="h6">Confirm Delete</Typography>
          </Box>
        </DialogTitle>
        <DialogContent className="mt-4">
          <DialogContentText>
            Are you sure you want to delete this client? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions className="p-4">
          <Button onClick={() => setDeleteDialog({ open: false, id: null })} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EvDashboardView;