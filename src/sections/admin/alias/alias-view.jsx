/* eslint-disable react-hooks/exhaustive-deps */
// src/sections/admin/aliases/aliases-view.jsx
import { format } from 'timeago.js';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/AddCircleOutline';
import {
  Box,
  Chip,
  Paper,
  Table,
  Stack,
  Button,
  TableRow,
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

import { ALIAS_ACTIONS } from 'src/redux/alias/action';

import CreateAlias from './create-alias';
import UpdateAlias from './update-alias';

const AliasesView = () => {
  const { aliases: allAliases, pagination } = useSelector((reducers) => reducers.aliasReducer);
  const [aliases, setAliases] = useState([]);
  const [query, setQuery] = useState('');
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, alias: null });
  const [isOpenCreateModal, setOpenCreateModal] = useState(false);
  const queryDebounceValue = useDebounce(query, 500);
  const dispatch = useDispatch();

  useEffect(() => {
    setAliases([...allAliases]);
  }, [allAliases]);

  const fetchAllAliases = () => {
    dispatch({
      type: ALIAS_ACTIONS.GET_ALIASES,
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
    fetchAllAliases();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue]);

  const openUpdateModal = (alias) => {
    setUpdateModalConfig({
      alias,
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
      type: ALIAS_ACTIONS.UPDATE_PAGINATION,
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
      type: ALIAS_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: page,
        },
      },
    });
  };

  return (
    <Box className="p-6" sx={{ padding: 2 }}>
      <Stack spacing={3}>
        {/* Filters */}
        <Stack direction="row" justifyContent="space-between">
          <TextField
            size="small"
            placeholder="Search aliases..."
            className="flex-1 max-w-md"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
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
            sx={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '16px' }}
            onClick={() => setOpenCreateModal(true)}
          >
            <AddIcon />
            Add Alias
          </Button>
        </Stack>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {aliases.map((alias) => (
                <TableRow key={alias.id}>
                  <TableCell>
                    <Typography variant="body1">{alias.name}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {alias.description || 'No description'}
                    </Typography>
                  </TableCell>
                  <TableCell>{format(alias.createdAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label={alias?.status === 1 ? 'Active' : 'Inactive'}
                      size="small"
                      variant="outlined"
                      sx={{
                        backgroundColor: alias?.status === 1 ? '#dbffd9' : '#ffdddd',
                        borderColor: alias?.status === 1 ? 'green' : 'red',
                        color: alias?.status === 1 ? 'green' : 'red',
                        borderRadius: '5px',
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => openUpdateModal(alias)} size="small">
                      <EditIcon fontSize="small" />
                    </IconButton>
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

      <UpdateAlias
        open={updateModalConfig.open}
        onClose={closeUpdateModal}
        alias={updateModalConfig.alias}
        refetch={fetchAllAliases}
      />

      <CreateAlias
        open={isOpenCreateModal}
        onClose={() => setOpenCreateModal(false)}
        refetch={fetchAllAliases}
      />
    </Box>
  );
};

export default AliasesView;
