/* eslint-disable no-nested-ternary */
// src/sections/admin/insurance/insurance-view.jsx
/* eslint-disable react-hooks/exhaustive-deps */
import { format } from 'timeago.js';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import DeleteIcon from '@mui/icons-material/Delete';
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

import { INSURANCE_ACTIONS } from 'src/redux/insurance/action';

import CreateInsurance from './create-insurance';
import UpdateInsurance from './update-insurance';

const InsuranceView = () => {
  const dispatch = useDispatch();
  const [tab, setTab] = useState(0);
  const [status, setStatus] = useState('');
  const [query, setQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, insurance: null });

  const { insurances, pagination } = useSelector((state) => state.insuranceReducer);
  const queryDebounceValue = useDebounce(query, 500);

  const getStatusCount = (statusValue) =>
    insurances.filter((insurance) => insurance.status === statusValue).length;

  const fetchInsurances = () => {
    dispatch({
      type: INSURANCE_ACTIONS.GET_ALL_INSURANCES,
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
    fetchInsurances();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue, status]);

  const handleDelete = () => {
    dispatch({
      type: INSURANCE_ACTIONS.DELETE_INSURANCE,
      payload: {
        queryParams: { id: deleteDialog.id },
        onSuccess: () => {
          setDeleteDialog({ open: false, id: null });
          fetchInsurances();
        },
      },
    });
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Insurance</Typography>
          <Button
            variant="contained"
            onClick={() => setCreateModalOpen(true)}
            startIcon={<AddIcon />}
            className="normal-case"
          >
            Add Insurance
          </Button>
        </Stack>

        <Box className="border-b">
          <Tabs
            value={tab}
            onChange={(_, newValue) => {
              setTab(newValue);
              setStatus(newValue === 0 ? '' : newValue === 1 ? '1' : '0');
            }}
          >
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  All <Chip size="small" label={insurances?.length || 0} />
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
            placeholder="Search insurance..."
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
                <TableCell>Name</TableCell>
                <TableCell>Added</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {insurances.map((insurance) => (
                <TableRow key={insurance.id}>
                  <TableCell sx={{ textTransform: 'capitalize' }}>
                    {insurance.insuranceName}
                  </TableCell>
                  <TableCell>{format(insurance.createdAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label={insurance.status === 1 ? 'Active' : 'Inactive'}
                      color={insurance.status === 1 ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton
                        size="small"
                        onClick={() => setUpdateModalConfig({ open: true, insurance })}
                        color="primary"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => setDeleteDialog({ open: true, id: insurance.id })}
                        color="error"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
              {insurances.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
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
            onPageChange={(_, page) =>
              dispatch({
                type: INSURANCE_ACTIONS.UPDATE_PAGINATION,
                payload: {
                  pagination: {
                    ...pagination,
                    currentPage: page + 1,
                  },
                },
              })
            }
            onRowsPerPageChange={(e) =>
              dispatch({
                type: INSURANCE_ACTIONS.UPDATE_PAGINATION,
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

      <CreateInsurance
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        refetch={fetchInsurances}
      />

      <UpdateInsurance
        open={updateModalConfig.open}
        onClose={() => setUpdateModalConfig({ open: false, insurance: null })}
        insurance={updateModalConfig.insurance}
        refetch={fetchInsurances}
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
            Are you sure you want to delete this insurance? This action cannot be undone.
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

export default InsuranceView;
