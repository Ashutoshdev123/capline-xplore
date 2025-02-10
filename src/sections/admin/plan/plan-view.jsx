/* eslint-disable no-unused-vars */
/* eslint-disable no-nested-ternary */
// src/sections/admin/plan/plan-view.jsx
/* eslint-disable react-hooks/exhaustive-deps */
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
  Autocomplete,
  DialogActions,
  DialogContent,
  TableContainer,
  InputAdornment,
  TablePagination,
  DialogContentText,
} from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { PLAN_ACTIONS } from 'src/redux/plan/action';
import { INSURANCE_ACTIONS } from 'src/redux/insurance/action';

import CreatePlan from './create-plan';
import UpdatePlan from './update-plan';

const PlanView = () => {
  const dispatch = useDispatch();
  const [tab, setTab] = useState(0);
  const [status, setStatus] = useState('');
  const [query, setQuery] = useState('');
  const [insuranceQuery, setInsuranceQuery] = useState('');
  const [selectedInsurance, setSelectedInsurance] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, plan: null });
  const { insurances } = useSelector((state) => state.insuranceReducer);

  const { plans, pagination } = useSelector((state) => state.planReducer);
  const queryDebounceValue = useDebounce(query, 500);

  const getStatusCount = (statusValue) =>
    plans.filter((plan) => plan.status === statusValue).length;

  const fetchPlans = () => {
    dispatch({
      type: PLAN_ACTIONS.GET_ALL_PLANS,
      payload: {
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
          query: queryDebounceValue,
          insuranceId: selectedInsurance?.id ? selectedInsurance?.id : undefined,
        },
      },
    });
  };

  const fetchInsurances = () => {
    dispatch({
      type: INSURANCE_ACTIONS.GET_ALL_INSURANCES,
      payload: {
        queryParams: {
          perPage: 100,
        },
      },
    });
  };

  useEffect(() => {
    fetchPlans();
    fetchInsurances();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue, selectedInsurance]);

  const handleDelete = () => {
    dispatch({
      type: PLAN_ACTIONS.DELETE_PLAN,
      payload: {
        queryParams: { id: deleteDialog.id },
        onSuccess: () => {
          setDeleteDialog({ open: false, id: null });
          fetchPlans();
        },
      },
    });
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Plans</Typography>
          <Button
            variant="contained"
            onClick={() => setCreateModalOpen(true)}
            startIcon={<AddIcon />}
            className="normal-case"
          >
            Add Plan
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
                  All <Chip size="small" label={plans?.length || 0} />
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
          <Autocomplete
            getOptionLabel={(option) => option.insuranceName}
            options={insurances}
            sx={{ width: 300 }}
            ListboxProps={{
              sx: {
                maxHeight: '300px',
                minWidth: 400,
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                boxShadow: '10px 10px 5px 0px rgba(0,0,0,0.75)',
                '& .MuiAutocomplete-option': {
                  borderBottom: '1px solid #f0f0f0',
                  '&:last-child': {
                    borderBottom: 'none',
                  },
                },
              },
            }}
            renderOption={(props, option) => (
              <li {...props}>
                <Box>
                  <Box>{option.insuranceName}</Box>
                </Box>
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Insurance"
                value={insuranceQuery}
                onChange={(e) => setInsuranceQuery(e.target.value)}
                variant="outlined"
                size="small"
              />
            )}
            value={selectedInsurance}
            onChange={(event, newValue) => {
              setSelectedInsurance(newValue);
            }}
            isOptionEqualToValue={(option, value) => option.insuranceName === value.insuranceName}
          />
          <TextField
            size="small"
            placeholder="Search by employer name or group number"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ width: 400 }}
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
                <TableCell>Employer Name</TableCell>
                <TableCell>Insurance</TableCell>
                <TableCell>Plan Type</TableCell>
                <TableCell>Group Number</TableCell>
                <TableCell>Annual Max</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {plans.map((plan) => (
                <TableRow key={plan.id}>
                  <TableCell sx={{ textTransform: 'capitalize' }}>{plan.employerName}</TableCell>
                  <TableCell sx={{ textTransform: 'capitalize' }}>
                    {plan?.insurance?.name || ''}
                  </TableCell>
                  <TableCell>{plan.planType}</TableCell>
                  <TableCell>{plan.groupNumber}</TableCell>
                  <TableCell>{plan.annualMax}</TableCell>
                  <TableCell>
                    <Chip
                      label={plan.status === 1 ? 'Active' : 'Inactive'}
                      color={plan.status === 1 ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton
                        size="small"
                        onClick={() => setUpdateModalConfig({ open: true, plan })}
                        color="primary"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => setDeleteDialog({ open: true, id: plan.id })}
                        color="error"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
              {plans.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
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
                type: PLAN_ACTIONS.UPDATE_PAGINATION,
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
                type: PLAN_ACTIONS.UPDATE_PAGINATION,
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

      <CreatePlan
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        refetch={fetchPlans}
      />

      <UpdatePlan
        open={updateModalConfig.open}
        onClose={() => setUpdateModalConfig({ open: false, plan: null })}
        plan={updateModalConfig.plan}
        refetch={fetchPlans}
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
            Are you sure you want to delete this plan? This action cannot be undone.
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

export default PlanView;
