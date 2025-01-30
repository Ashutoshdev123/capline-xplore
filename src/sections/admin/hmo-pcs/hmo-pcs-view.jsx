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

import { HMO_PCS_ACTIONS } from 'src/redux/hmo-pcs/action';

import CreateHmoPcs from './create-hmo-pcs';
import UpdateHmoPcs from './update-hmo-pcs';

const HmoPcsView = () => {
  const dispatch = useDispatch();
  const { hmoPcsList, pagination } = useSelector((state) => state.hmoPcsReducer);
  const [query, setQuery] = useState('');
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, pcs: null });
  const [isOpenCreateModal, setOpenCreateModal] = useState(false);
  const queryDebounceValue = useDebounce(query, 500);

  const fetchAllPcs = () => {
    dispatch({
      type: HMO_PCS_ACTIONS.GET_ALL_HMO_PCS,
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
    fetchAllPcs();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue]);

  const openUpdateModal = (pcs) => {
    setUpdateModalConfig({
      pcs,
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
      type: HMO_PCS_ACTIONS.UPDATE_PAGINATION,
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
      type: HMO_PCS_ACTIONS.UPDATE_PAGINATION,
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
            placeholder="Search PCS..."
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
            Add PCS
          </Button>
        </Stack>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>PCS Name</TableCell>
                <TableCell>PCS ID</TableCell>
                <TableCell>Coverage Book</TableCell>
                <TableCell>Insurance</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {hmoPcsList.map((pcs) => (
                <TableRow sx={{ textTransform: 'capitalize' }} key={pcs.id}>
                  <TableCell>{pcs?.pcsName}</TableCell>
                  <TableCell>{pcs?.pcsId}</TableCell>
                  <TableCell>{pcs?.coverageBook}</TableCell>
                  <TableCell>{pcs?.insurance?.name}</TableCell>
                  <TableCell>{format(pcs.createdAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label={pcs.status === 1 ? 'Active' : 'Inactive'}
                      size="small"
                      sx={{
                        backgroundColor: pcs.status === 1 ? '#dbffd9' : '#ffdddd',
                        borderColor: pcs.status === 1 ? 'green' : 'red',
                        color: pcs.status === 1 ? 'green' : 'red',
                        borderRadius: '5px',
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton onClick={() => openUpdateModal(pcs)} size="small">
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
      <CreateHmoPcs
        open={isOpenCreateModal}
        onClose={() => setOpenCreateModal(false)}
        refetch={fetchAllPcs}
      />
      <UpdateHmoPcs
        open={updateModalConfig.open}
        onClose={closeUpdateModal}
        refetch={fetchAllPcs}
        pcs={updateModalConfig.pcs}
      />
    </Box>
  );
};

export default HmoPcsView;
