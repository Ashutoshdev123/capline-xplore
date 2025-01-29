/* eslint-disable react-hooks/exhaustive-deps */
import { format } from 'timeago.js';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/AddCircleOutline';
import {
  Box,
  Chip,
  Stack,
  Paper,
  Table,
  Button,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  IconButton,
  TableContainer,
  InputAdornment,
  TablePagination,
} from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { HMO_INSURANCE_ACTIONS } from 'src/redux/hmo-insurance/action';

import CreateHmoInsurance from './create-hmo-insurance';
import UpdateHmoInsurance from './update-hmo-insurance';

const HmoInsuranceView = () => {
  const dispatch = useDispatch();
  const { hmoInsurances, pagination } = useSelector((state) => state.hmoInsuranceReducer);
  const [query, setQuery] = useState('');
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, insurance: null });
  const [isOpenCreateModal, setOpenCreateModal] = useState(false);
  const queryDebounceValue = useDebounce(query, 500);

  const fetchAllInsurances = () => {
    dispatch({
      type: HMO_INSURANCE_ACTIONS.GET_ALL_HMO_INSURANCES,
      payload: {
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
          query,
        },
      },
    });
  };

  useEffect(() => {
    fetchAllInsurances();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue]);

  const openUpdateModal = (insurance) => {
    setUpdateModalConfig({
      insurance,
      open: true,
    });
  };

  const closeUpdateModal = () => {
    setUpdateModalConfig((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const onChangeRowsPerPage = (perPage) => {
    dispatch({
      type: HMO_INSURANCE_ACTIONS.UPDATE_PAGINATION,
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
      type: HMO_INSURANCE_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: page,
        },
      },
    });
  };

  return (
    <Box padding={4}>
      <Stack spacing={3}>
        {/* Filters */}
        <Stack direction="row" justifyContent="space-between">
          <TextField
            size="small"
            placeholder="Search insurance..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{ width: 300 }}
          />

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenCreateModal(true)}
          >
            Add Insurance
          </Button>
        </Stack>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Insurance Name</TableCell>
                <TableCell>Insurance ID</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {hmoInsurances.map((insurance) => (
                <TableRow sx={{ textTransform: 'capitalize' }} key={insurance.id}>
                  <TableCell>{insurance.insuranceName}</TableCell>
                  <TableCell>{insurance.insuranceId}</TableCell>
                  <TableCell>{format(insurance.createdAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label={insurance.status === 1 ? 'Active' : 'Inactive'}
                      size="small"
                      sx={{
                        backgroundColor: insurance.status === 1 ? '#dbffd9' : '#ffdddd',
                        borderColor: insurance.status === 1 ? 'green' : 'red',
                        color: insurance.status === 1 ? 'green' : 'red',
                        borderRadius: '5px',
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton onClick={() => openUpdateModal(insurance)} size="small">
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50]}
            component="div"
            count={pagination?.total || 0}
            rowsPerPage={pagination?.perPage || 0}
            page={(pagination?.currentPage || 1) - 1 || 0}
            onPageChange={(e, newPage) => onPageChange(newPage + 1)}
            onRowsPerPageChange={(e) => onChangeRowsPerPage(e.target.value)}
          />
        </TableContainer>
      </Stack>
      <CreateHmoInsurance
        open={isOpenCreateModal}
        onClose={() => setOpenCreateModal(false)}
        refetch={fetchAllInsurances}
      />
      <UpdateHmoInsurance
        open={updateModalConfig.open}
        onClose={closeUpdateModal}
        refetch={fetchAllInsurances}
        insurance={updateModalConfig.insurance}
      />
    </Box>
  );
};

export default HmoInsuranceView;
