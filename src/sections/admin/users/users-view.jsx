/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { format } from 'timeago.js';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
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
  Avatar,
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

import { USER_ACTIONS } from 'src/redux/user/action';
import { RBAC_ACTIONS } from 'src/redux/rbac/action';

import CreateUser from './create-user';
import UpdateModal from './update-modal';
import UsertTaskmMenu from './user-task-menu';

const UsersView = () => {
  const [tab, setTab] = useState(0);
  const { allUsers, pagination } = useSelector((reducers) => reducers.userReducer);
  const { roles } = useSelector((reducers) => reducers.rbacReducer);
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const [updateModalConfig, setUpdateModalConfig] = useState({ open: false, user: null });
  const [isOpenCreateModal, setOpenCreateModal] = useState(false);
  const queryDebounceValue = useDebounce(query, 500);
  const dispatch = useDispatch();

  useEffect(() => {
    setUsers([...allUsers]);
  }, [allUsers]);

  const fetchAllUsers = () => {
    dispatch({
      type: USER_ACTIONS.GET_ALL_USERS,
      payload: {
        body: {
          type: 'admins',
        },
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
          query,
        },
      },
    });
  };

  useEffect(() => {
    fetchAllUsers();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue]);

  useEffect(() => {
    dispatch({
      type: RBAC_ACTIONS.GET_AVAILABLE_ROLES,
      payload: {
        queryParams: {
          perPage: 20,
          page: 1,
        },
      },
    });
  }, []);

  const openUpdateModal = (user) => {
    setUpdateModalConfig({
      user,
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
      type: USER_ACTIONS.UPDATE_PAGINATION,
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
      type: USER_ACTIONS.UPDATE_PAGINATION,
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
              size="small"
              placeholder="Search..."
              className="flex-1"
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
          </Stack>

          <Button
            variant="contained"
            sx={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '16px' }}
            onClick={() => setOpenCreateModal(true)}
          >
            <AddIcon />
            Add Users
          </Button>
        </Stack>

        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User Details</TableCell>
                <TableCell>Team</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Joined</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.email}>
                  <TableCell>
                    <Stack direction="row" spacing={2} className="items-center">
                      <Avatar src={user.profilePicture} alt={user.name} />
                      <Box>
                        <Typography variant="body1">{user.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {user.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>{user?.team?.name || 'NA'}</TableCell>
                  <TableCell>{user?.role || 'NA'}</TableCell>
                  <TableCell>{user?.mobileNumber || 'NA'}</TableCell>
                  <TableCell>{format(user.createdAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label={user?.status === 1 ? 'Active' : 'Inactive'}
                      size="small"
                      variant="outlined"
                      sx={{
                        backgroundColor: user?.status === 1 ? '#dbffd9' : '#ffdddd',
                        borderColor: user?.status === 1 ? 'green' : 'red',
                        color: user?.status === 1 ? 'green' : 'red',
                        borderRadius: '5px',
                      }}
                    />
                  </TableCell>

                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton onClick={() => openUpdateModal(user)} size="small">
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <UsertTaskmMenu onClose={() => {}} refetch={fetchAllUsers} user={user} />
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
            page={pagination?.currentPage - 1 || 0}
            onPageChange={(e, newPage) => onPageChange(newPage + 1)}
            onRowsPerPageChange={(e) => onChangeRowsPerPage(e.target.value)}
          />
        </TableContainer>
      </Stack>
      <UpdateModal
        open={updateModalConfig.open}
        onClose={closeUpdateModal}
        user={updateModalConfig.user}
        refetch={fetchAllUsers}
        roles={roles}
      />
      <CreateUser
        open={isOpenCreateModal}
        onClose={() => setOpenCreateModal(false)}
        roles={roles}
        refetch={fetchAllUsers}
      />
    </Box>
  );
};

export default UsersView;
