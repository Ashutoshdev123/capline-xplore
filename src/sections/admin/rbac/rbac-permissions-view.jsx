/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';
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

import { RBAC_ACTIONS } from 'src/redux/rbac/action';

import CreatePermissions from './create-permissions';

const PermissionsView = () => {
  const [tab, setTab] = useState(0);
  const { permissions, pagination } = useSelector((reducers) => reducers.rbacReducer);
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const queryDebounceValue = useDebounce(query, 500);
  const [isOpenCreateModal, setOpenCreateModal] = useState(false);

  // eslint-disable-next-line no-unused-vars
  const dispatch = useDispatch();

  const fetchAllPermissions = () => {
    dispatch({
      type: RBAC_ACTIONS.GET_ALL_PERMISSIONS,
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
    fetchAllPermissions();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue]);

  useEffect(() => {
    setUsers([...permissions]);
  }, [permissions]);

  const onChangeRowsPerPage = (perPage) => {
    dispatch({
      type: RBAC_ACTIONS.UPDATE_PAGINATION,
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
      type: RBAC_ACTIONS.UPDATE_PAGINATION,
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
        {/* Tabs */}
        <Box className="border-b">
          <Tabs value={tab} onChange={(e, newValue) => setTab(newValue)}>
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  All <Chip size="small" label={users?.length || 0} />
                </Box>
              }
            />
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  Active <Chip size="small" label={users?.length || 0} color="success" />
                </Box>
              }
            />
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  Pending <Chip size="small" label="0" color="warning" />
                </Box>
              }
            />
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  Banned <Chip size="small" label="0" color="error" />
                </Box>
              }
            />
            <Tab
              label={
                <Box className="flex items-center gap-2">
                  Rejected <Chip size="small" label="0" />
                </Box>
              }
            />
          </Tabs>
        </Box>

        {/* Filters */}
        <Stack direction="row" justifyContent="space-between">
          <Stack direction="row" spacing={2}>
            <Select size="small" defaultValue="" className="w-48" displayEmpty>
              <MenuItem value="">Role</MenuItem>
              <MenuItem value="admins">Admin</MenuItem>
              <MenuItem value="customers">Customer</MenuItem>
            </Select>
            <TextField
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              size="small"
              placeholder="Search..."
              className="flex-1"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
          <Button
            variant="contained"
            sx={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '16px' }}
            onClick={() => setOpenCreateModal(true)}
          >
            <AddIcon />
            Add Permission
          </Button>
        </Stack>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Permission</TableCell>
                <TableCell>Scope</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((permission) => (
                <TableRow key={permission?.name || ''}>
                  <TableCell>
                    <Stack direction="row" spacing={2} className="items-center">
                      <Box>
                        <Typography variant="body1">{permission?.name || ''}</Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" fontWeight="700">
                      {permission?.scope || ''}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <TableCell>
                      <Chip
                        label={permission?.status === 1 ? 'Active' : 'Inactive'} 
                        size="small"
                        variant="outlined"
                        sx={{
                          backgroundColor: permission?.status === 1 ? '#dbffd9' : '#ffdddd',
                          borderColor: permission?.status === 1 ? 'green' : 'red', 
                          color: permission?.status === 1 ? 'green' : 'red',
                          borderRadius: '5px',
                        }}
                      />
                    </TableCell>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small">
                      <MoreVertIcon fontSize="small" />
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
            page={pagination?.currentPage - 1 || 0}
            onPageChange={(e, newPage) => onPageChange(newPage + 1)}
            onRowsPerPageChange={(e) => onChangeRowsPerPage(e.target.value)}
          />
        </TableContainer>
      </Stack>
      <CreatePermissions
        open={isOpenCreateModal}
        onClose={() => setOpenCreateModal(false)}
        refetch={fetchAllPermissions}
      />
    </Box>
  );
};

export default PermissionsView;
