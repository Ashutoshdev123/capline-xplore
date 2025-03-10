/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable arrow-body-style */
import { useDispatch } from 'react-redux';
// /* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react';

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

import { HMO_INSURANCE_ACTIONS } from 'src/redux/hmo-insurance/action';


const ServiceCodesHmo = () => {
  const dispatch = useDispatch();

  const [selectedInsurance, setSelectedInsurance] = useState();
  const [insuranceQuery, setInsuranceQuery] = useState('');


  const fetchHmoInsurances = () => {
      dispatch({
        type: HMO_INSURANCE_ACTIONS.GET_ALL_HMO_INSURANCES,
        payload: {},
      });
    };
  

  useEffect(() => {
    fetchHmoInsurances();
    }, []);

  return (
    <Box sx={{ padding: 2 }}>
      <Stack spacing={3}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Service Codes</Typography>
          <Box gap={1} display="flex">
            <Button
              variant="contained"
            //   disabled={selectedRows.length === 0}
            //   onClick={handleBulkDelete}
              startIcon={<DeleteIcon />}
              className="normal-case"
            >
              {/* Delete {selectedRows.length > 0 ? `(${selectedRows.length})` : ''} */}
            </Button>

            <Button
              variant="contained"
            //   disabled={!(selectedPlan?.id && selectedInsurance?.id)}
            //   onClick={handleImport}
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
            //   disabled={!(selectedPlan && selectedPlan.id)}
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
            // options={insurances}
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
            // disabled={!(selectedInsurance && selectedInsurance.id)}
            sx={{ width: '300px' }}
            getOptionLabel={(option) => option.employerName}
            // options={plans}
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
                // value={planQuery}
                // onChange={(e) => setPlanQuery(e.target.value)}
                variant="outlined"
                size="small"
              />
            )}
            // value={selectedPlan}
            onChange={(event, newValue) => {
            //   setSelectedPlan(newValue);
            }}
            isOptionEqualToValue={(option, value) => option.employerName === value.employerName}
          />

          <TextField
            size="small"
            placeholder="Search..."
            className="flex-1"
            // value={searchQuery}
            // onChange={(e) => setSearchQuery(e.target.value)}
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
                    // checked={serviceCodes.length > 0 && selectedRows.length === serviceCodes.length}
                    // indeterminate={
                    //   selectedRows.length > 0 && selectedRows.length < serviceCodes.length
                    // }
                    // onChange={handleSelectAll}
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
              {/* {serviceCodes?.map((code) => ( */}
                <TableRow sx={{ textTransform: 'capitalize' }} >
                  <TableCell padding="checkbox">
                    <Checkbox
                    />
                  </TableCell>
                  {/* <TableCell>{code.serviceCode}</TableCell>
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
                  </TableCell> */}
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton
                        size="small"
                        color="primary"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        // onClick={() => setDeleteDialog({ open: true, id: code.id })}
                        color="error"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              {/* ))} */}
              {/* {serviceCodes.length === 0 && ( */}
                <TableRow>
                  <TableCell />
                  <TableCell />
                  <TableCell colSpan={4} align="center">
                    <Typography variant="body2" sx={{ py: 3 }}>
                      No records found
                    </Typography>
                  </TableCell>
                </TableRow>
              {/* )} */}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>

      <Dialog
        // open={deleteDialog.open}
        // onClose={() => setDeleteDialog({ open: false, id: null })}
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
          <Button  variant="outlined">
            Cancel
          </Button>
          <Button color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>


    </Box>
  );
};

export default ServiceCodesHmo;
