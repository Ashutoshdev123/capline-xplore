/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import ImportIcon from '@mui/icons-material/Download';
import AddIcon from '@mui/icons-material/AddCircleOutline';
import RestorePageTwoToneIcon from '@mui/icons-material/RestorePageTwoTone';
import {
  Box,
  Chip,
  Paper,
  Table,
  Stack,
  Dialog,
  Button,
  Checkbox,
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
  DialogContentText,
} from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { PLAN_ACTIONS } from 'src/redux/plan/action';
import { INSURANCE_ACTIONS } from 'src/redux/insurance/action';
import { SERVICE_CODE_ACTIONS } from 'src/redux/service-codes/action';

import ImportServiceCodes from './import-preview';
import UpdateServiceCode from './update-service-code';
import CreateServiceCode from './create-service-code';

const ServiceCodesView = () => {
  const dispatch = useDispatch();

  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, serviceCode: null });
  const [insuranceQuery, setInsuranceQuery] = useState('');
  const [selectedInsurance, setSelectedInsurance] = useState();
  const [selectedRows, setSelectedRows] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const debounceValue = useDebounce(searchQuery);

  const [planQuery, setPlanQuery] = useState('');
  const [selectedPlan, setSelectedPlan] = useState();

  const { insurances } = useSelector((state) => state.insuranceReducer);
  const { serviceCodes } = useSelector((state) => state.serviceCodeReducer);
  const { plans } = useSelector((state) => state.planReducer);

  const fetchInsurances = () => {
    dispatch({
      type: INSURANCE_ACTIONS.GET_ALL_INSURANCES,
      payload: {},
    });
  };

  const fetchPlans = () => {
    if (selectedInsurance && selectedInsurance.id)
      dispatch({
        type: PLAN_ACTIONS.GET_PLAN_BY_INSURANCE_ID,
        payload: {
          queryParams: {
            id: selectedInsurance.id,
          },
        },
      });
  };

  const fetchServiceCodes = () => {
    if (selectedPlan && selectedPlan.id) {
      dispatch({
        type: SERVICE_CODE_ACTIONS.GET_SERVICE_CODES,
        payload: {
          queryParams: {
            planId: selectedPlan.id,
            query: searchQuery || '',
            perPage: 1000,
          },
        },
      });
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleImport = () => {
    dispatch({
      type: SERVICE_CODE_ACTIONS.IMPORT_SERVICE_CODES,
      payload: {
        body: {
          insuranceId: selectedInsurance.id,
          planId: selectedPlan.id,
        },
        onSuccess: () => {
          setImportModalOpen(true);
        },
        onFailure: () => {},
      },
    });
  };

  const flushServiceCodes = () => {
    dispatch({ type: SERVICE_CODE_ACTIONS.FLUSH_SERVICE_CODES, payload: {} });
  };

  useEffect(() => {
    fetchServiceCodes();
    return flushServiceCodes;
  }, [selectedPlan, debounceValue]);

  useEffect(() => {
    if (!selectedInsurance) {
      setSelectedPlan(null);
    }
    fetchPlans();
  }, [selectedInsurance]);

  useEffect(() => {
    fetchInsurances();
  }, []);

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedRows(serviceCodes.map((client) => client.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleBulkDelete = () => {
    console.log('handleBulkDelete called with ids:', selectedRows);
    if (selectedRows.length === 0) return;

    setDeleteDialog({
      open: true,
      id: selectedRows,
      isBulk: true,
    });
  };

  const handleDelete = () => {
    const { id, isBulk } = deleteDialog;
    dispatch({
      type: isBulk
        ? SERVICE_CODE_ACTIONS.DELETE_MANY_CODES
        : SERVICE_CODE_ACTIONS.DELETE_SERVICE_CODE,
      payload: {
        queryParams: isBulk ? { ids: id } : { id },
        onSuccess: () => {
          setDeleteDialog({ open: false, id: null, isBulk: false });
          setSelectedRows?.([]);
          fetchServiceCodes();
        },
        onFailure: (error) => {
          console.error('Delete failed:', error);
          setDeleteDialog({ open: false, id: null, isBulk: false });
        },
      },
    });
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Service Codes</Typography>
          <Box gap={1} display="flex">
            <Button
              variant="contained"
              disabled={selectedRows.length === 0}
              onClick={handleBulkDelete}
              startIcon={<DeleteIcon />}
              className="normal-case"
            >
              Delete {selectedRows.length > 0 ? `(${selectedRows.length})` : ''}
            </Button>

            <Button
              variant="contained"
              disabled={!(selectedPlan?.id && selectedInsurance?.id)}
              onClick={handleImport}
              startIcon={<ImportIcon />}
              className="normal-case"
            >
              Import
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() =>
                window.open(
                  'https://docs.google.com/spreadsheets/d/1aLtWspIEdWzDm3isMVU4tD-p4UrhoHWdbuajUirSXNc/edit?gid=0#gid=0'
                )
              }
              sx={{
                minWidth: '40px',
                width: '40px',
              }}
            >
              <RestorePageTwoToneIcon />
            </Button>
            <Button
              variant="contained"
              disabled={!(selectedPlan && selectedPlan.id)}
              onClick={() => setCreateModalOpen(true)}
              startIcon={<AddIcon />}
              className="normal-case"
            >
              Add Code
            </Button>
          </Box>
        </Stack>

        <Stack direction="row" spacing={2}>
          <Autocomplete
            sx={{ width: '300px' }}
            getOptionLabel={(option) => option.insuranceName}
            options={insurances}
            ListboxProps={{
              sx: {
                maxHeight: '300px',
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
          <Autocomplete
            disabled={!(selectedInsurance && selectedInsurance.id)}
            sx={{ width: '300px' }}
            getOptionLabel={(option) => option.employerName}
            options={plans}
            ListboxProps={{
              sx: {
                maxHeight: '300px',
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
                  <Box>{option.employerName}</Box>
                </Box>
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Employer"
                value={planQuery}
                onChange={(e) => setPlanQuery(e.target.value)}
                variant="outlined"
                size="small"
              />
            )}
            value={selectedPlan}
            onChange={(event, newValue) => {
              setSelectedPlan(newValue);
            }}
            isOptionEqualToValue={(option, value) => option.employerName === value.employerName}
          />

          <TextField
            size="small"
            placeholder="Search..."
            className="flex-1"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        </Stack>

        <TableContainer
          component={Paper}
          sx={{
            maxHeight: 600,
            overflow: 'auto',
          }}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={serviceCodes.length > 0 && selectedRows.length === serviceCodes.length}
                    indeterminate={
                      selectedRows.length > 0 && selectedRows.length < serviceCodes.length
                    }
                    onChange={handleSelectAll}
                  />
                </TableCell>
                <TableCell>Code</TableCell>
                <TableCell>Tooth Covered</TableCell>
                <TableCell>Coverage Frequency</TableCell>
                <TableCell>Age</TableCell>
                <TableCell>Pre Auth Needed</TableCell>
                <TableCell>Downgrade Applicable</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {serviceCodes?.map((code) => (
                <TableRow sx={{ textTransform: 'capitalize' }} key={code.id}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedRows.includes(code.id)}
                      onChange={() => handleSelectRow(code.id)}
                    />
                  </TableCell>
                  <TableCell>{code.serviceCode}</TableCell>
                  <TableCell>{code?.toothCovered || '-'}</TableCell>
                  <TableCell>{code?.coverageFrequency || '-'}</TableCell>
                  <TableCell>{code.age || '-'}</TableCell>
                  <TableCell>{code.preAuthNeeded || '-'}</TableCell>
                  <TableCell>{code.downgradeApplicable || '-'}</TableCell>
                  <TableCell>
                    <Chip
                      label={code?.status === 1 ? 'Active' : 'Inactive'}
                      size="small"
                      variant="outlined"
                      sx={{
                        backgroundColor: code?.status === 1 ? '#dbffd9' : '#ffdddd',
                        borderColor: code?.status === 1 ? 'green' : 'red',
                        color: code?.status === 1 ? 'green' : 'red',
                        borderRadius: '5px',
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton
                        size="small"
                        onClick={() => setUpdateModalConfig({ open: true, serviceCode: code })}
                        color="primary"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => setDeleteDialog({ open: true, id: code.id })}
                        color="error"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
              {serviceCodes.length === 0 && (
                <TableRow>
                  <TableCell />
                  <TableCell />
                  <TableCell colSpan={4} align="center">
                    <Typography variant="body2" sx={{ py: 3 }}>
                      No records found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>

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
            Are you sure you want to delete this service Code? This action cannot be undone.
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

      <UpdateServiceCode
        serviceCode={updateModalConfig.serviceCode}
        open={updateModalConfig.open}
        refetch={() => {
          fetchServiceCodes();
          setUpdateModalConfig({ open: false, serviceCode: null });
        }}
        onClose={() => setUpdateModalConfig((prev) => ({ ...prev, open: false }))}
      />

      <CreateServiceCode
        serviceCode={createModalOpen.serviceCode}
        open={createModalOpen}
        planId={selectedPlan?.id}
        refetch={() => {
          fetchServiceCodes();
          setCreateModalOpen(false);
        }}
        onClose={() => setCreateModalOpen(false)}
      />

      <ImportServiceCodes
        open={importModalOpen}
        onClose={() => {
          setImportModalOpen(false);
        }}
        planId={selectedPlan?.id}
        fetchServiceCodes={fetchServiceCodes}
      />
    </Box>
  );
};

export default ServiceCodesView;
