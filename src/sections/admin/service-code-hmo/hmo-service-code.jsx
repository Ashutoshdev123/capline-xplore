/* eslint-disable react-hooks/exhaustive-deps */
// /* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react';
/* eslint-disable arrow-body-style */
import { useDispatch, useSelector } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import ImportIcon from '@mui/icons-material/Download';
import AddIcon from '@mui/icons-material/AddCircleOutline';
import RestorePageTwoToneIcon from '@mui/icons-material/RestorePageTwoTone';
import {
  Box,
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

import { HMO_PCS_ACTIONS } from 'src/redux/hmo-pcs/action';
import { HMO_INSURANCE_ACTIONS } from 'src/redux/hmo-insurance/action';
import { HMO_SERVICE_CODE_ACTIONS } from 'src/redux/hmo-service-code/action';

import HmoImportServiceCodes from './hmo-import-preview';
import HmoCreateServiceCode from './hmo-create-service-code';
import HmoUpdateServiceCode from './hmo-update-service-code';

const ServiceCodesHmo = () => {
  const dispatch = useDispatch();

  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [selectedInsurance, setSelectedInsurance] = useState();
  const [insuranceQuery, setInsuranceQuery] = useState('');
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [planQuery, setPlanQuery] = useState('');
  const [selectedPcs, setSelectedPcs] = useState();
  const [selectedRows, setSelectedRows] = useState([]);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const debounceValue = useDebounce(searchQuery);
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, serviceCode: null });

  const { hmoInsurances } = useSelector((state) => state.hmoServiceCodeReducer);
  const { hmoPcsList } = useSelector((state) => state.hmoPcsReducer);
  const { hmoserviceCodes = [] } = useSelector((state) => state.hmoServiceCodeReducer);

  const fetchHmoInsurances = () => {
    dispatch({
      type: HMO_INSURANCE_ACTIONS.GET_ALL_HMO_INSURANCES,
      payload: {},
    });
  };

  const fetchHmoPcs = () => {
    dispatch({
      type: HMO_PCS_ACTIONS.GET_ALL_HMO_PCS,
      payload: {},
    });
  };

  const handleImport = () => {
    dispatch({
      type: HMO_SERVICE_CODE_ACTIONS.IMPORT_HMO_SERVICE_CODES,
      payload: {
        body: {
          insuranceId: selectedInsurance.id,
          pcsId: selectedPcs.id,
        },
        onSuccess: () => {
          setImportModalOpen(true);
        },
        onFailure: () => {},
      },
    });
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

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedRows(hmoserviceCodes.map((client) => client.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleDelete = () => {
    const { id, isBulk } = deleteDialog;
    if (!id) {
      setDeleteDialog({ open: false, id: null, isBulk: false });
      return;
    }

    dispatch({
      type: isBulk
        ? HMO_SERVICE_CODE_ACTIONS.HMO_PCS_DELETE_MANY_CODE
        : HMO_SERVICE_CODE_ACTIONS.HMO_PCS_DELETE_CODE,
      payload: {
        queryParams: isBulk ? { ids: id } : { id },
        onSuccess: () => {
          setDeleteDialog({ open: false, id: null, isBulk: false });
          setSelectedRows?.([]);
          fetchHmoServiceCodes();
        },
        onFailure: (error) => {
          setDeleteDialog({ open: false, id: null, isBulk: false });
        },
      },
    });
  };

  const flushServiceCodes = () => {
    dispatch({ type: HMO_SERVICE_CODE_ACTIONS.HMO_FLUSH_SERVICE_CODES, payload: {} });
  };

  useEffect(() => {
    fetchHmoServiceCodes();
    return flushServiceCodes;
  }, [selectedPcs, debounceValue]);

  const fetchHmoServiceCodes = () => {
    if (selectedPcs && selectedPcs.id) {
      dispatch({
        type: HMO_SERVICE_CODE_ACTIONS.HMO_PCS_GET_CODE,
        payload: {
          queryParams: {
            pcsId: selectedPcs.id,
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

  useEffect(() => {
    fetchHmoInsurances();
  }, []);

  useEffect(() => {
    if (selectedPcs && selectedPcs.id) {
      fetchHmoServiceCodes();
    }
  }, [selectedPcs]);

  useEffect(() => {
    if (selectedPcs && selectedPcs.id) {
      fetchHmoServiceCodes();
    }
  }, [selectedPcs, searchQuery]);

  useEffect(() => {
    fetchHmoPcs();
  }, []);

  useEffect(() => {
    if (!selectedInsurance) {
      setSelectedPcs(null);
    }
    fetchHmoPcs();
  }, [selectedInsurance]);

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
              disabled={!(selectedPcs?.id && selectedInsurance?.id)}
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
                  'https://docs.google.com/spreadsheets/d/1_c2rtrirod1cp5RhFCiV1E6po7GDWuX31eanUfC0K_E/edit?gid=0#gid=0'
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
              disabled={!(selectedPcs && selectedPcs.id)}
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
            options={hmoInsurances}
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
            getOptionLabel={(option) => option.pcsName}
            options={hmoPcsList}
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
                  <Box>{option.pcsName}</Box>
                </Box>
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select PCS" // Changed from "Select Employer" for clarity
                value={planQuery}
                onChange={(e) => setPlanQuery(e.target.value)}
                variant="outlined"
                size="small"
              />
            )}
            value={selectedPcs}
            onChange={(event, newValue) => {
              setSelectedPcs(newValue);
            }}
            isOptionEqualToValue={(option, value) => option.pcsName === value.pcsName} // Changed from employerName to pcsName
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
                    checked={
                      hmoserviceCodes &&
                      hmoserviceCodes.length > 0 &&
                      selectedRows.length === hmoserviceCodes.length
                    }
                    indeterminate={
                      hmoserviceCodes &&
                      hmoserviceCodes.length > 0 &&
                      selectedRows.length > 0 &&
                      selectedRows.length < hmoserviceCodes.length
                    }
                    onChange={handleSelectAll}
                  />
                </TableCell>
                <TableCell>Code</TableCell>
                <TableCell>Pcs Name</TableCell>
                <TableCell>Patient Portion</TableCell>
                <TableCell>Insurance Portion</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {hmoserviceCodes?.map((code) => (
                <TableRow key={code.id} sx={{ textTransform: 'capitalize' }}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedRows.includes(code.id)}
                      onChange={() => handleSelectRow(code.id)}
                    />
                  </TableCell>
                  <TableCell>{code.serviceCode}</TableCell>
                  <TableCell>{code?.pcsName || '-'}</TableCell>
                  <TableCell>{code?.patientPortion || '-'}</TableCell>
                  <TableCell>{code.insurancePortion || '-'}</TableCell>
                  <TableCell>{code.amount || '-'}</TableCell>

                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton
                        size="small"
                        onClick={() => {
                          setUpdateModalConfig({
                            open: true,
                            serviceCode: {
                              ...code,
                              pcsId: selectedPcs?.id,
                            },
                          });
                        }}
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
              {hmoserviceCodes.length === 0 && (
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
          <Button variant="outlined" onClick={() => setDeleteDialog({ open: false, id: null })}>
            Cancel
          </Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <HmoUpdateServiceCode
        serviceCode={updateModalConfig.serviceCode}
        open={updateModalConfig.open}
        refetch={() => {
          fetchHmoServiceCodes();
          setUpdateModalConfig({ open: false, serviceCode: null });
        }}
        onClose={() => setUpdateModalConfig((prev) => ({ ...prev, open: false }))}
      />

      <HmoCreateServiceCode
        serviceCode={createModalOpen.serviceCode}
        open={createModalOpen}
        pcsId={selectedPcs?.id}
        refetch={() => fetchHmoServiceCodes()}
        onClose={() => setCreateModalOpen(false)}
      />
      <HmoImportServiceCodes
        open={importModalOpen}
        onClose={() => {
          setImportModalOpen(false);
          setCreateModalOpen(false);
        }}
        pcsId={selectedPcs?.id}
        fetchServiceCodes={fetchHmoServiceCodes}
      />
    </Box>
  );
};

export default ServiceCodesHmo;
