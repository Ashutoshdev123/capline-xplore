/* eslint-disable perfectionist/sort-imports */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { RBAC_ACTIONS } from 'src/redux/rbac/action';
import { format } from 'timeago.js';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/AddCircleOutline';

import EditIcon from '@mui/icons-material/Edit';
import MoreVertIcon from '@mui/icons-material/MoreVert';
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
  IconButton,
  TableContainer,
  TablePagination,
} from '@mui/material';
import CreateRole from './create-role';

const RbacRolesView = () => {
  const dispatch = useDispatch();
  const [roles, setRoles] = useState([]);
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const { roles: availableRoles, pagination } = useSelector((reducers) => reducers.rbacReducer);

  useEffect(() => {
    setRoles(availableRoles);
  }, [availableRoles]);

  const fetchRoles = () => {
    dispatch({
      type: RBAC_ACTIONS.GET_AVAILABLE_ROLES,
      payload: {
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
        },
      },
    });
  };

  useEffect(() => {
    fetchRoles();
  }, [pagination.perPage, pagination.currentPage]);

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
        <Stack display="flex" alignItems="flex-end" width="100%">
          <Button
            variant="contained"
            sx={{
              display: 'flex',
              width: '150px',
              alignItems: 'center',
              gap: '4px',
              fontSize: '16px',
            }}
            onClick={() => setCreateModalOpen(true)}
          >
            <AddIcon />
            Add Roles
          </Button>
        </Stack>
        {/* Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>name</TableCell>
                <TableCell>alias</TableCell>
                <TableCell>created on</TableCell>
                <TableCell>last updated</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {roles?.map((role) => (
                <TableRow key={role.id}>
                  <TableCell>{role?.name || 'NA'}</TableCell>
                  <TableCell>{role?.alias || 'NA'}</TableCell>
                  <TableCell>{format(role.createdAt)}</TableCell>
                  <TableCell>{format(role.updatedAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label={role?.status === 1 ? 'Active' : 'Inactive'}
                      size="small"
                      variant="outlined"
                      sx={{
                        backgroundColor: role?.status === 1 ? '#dbffd9' : '#ffdddd',
                        borderColor: role?.status === 1 ? 'green' : 'red',
                        color: role?.status === 1 ? 'green' : 'red', 
                        borderRadius: '5px',
                      }}
                    />{' '}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small">
                      <EditIcon fontSize="small" />
                    </IconButton>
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
            page={(pagination?.currentPage || 1) - 1}
            onPageChange={(e, newPage) => onPageChange(newPage + 1)}
            onRowsPerPageChange={(e) => onChangeRowsPerPage(e.target.value)}
          />
        </TableContainer>
      </Stack>
      <CreateRole
        open={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        refetch={fetchRoles}
      />
    </Box>
  );
};

export default RbacRolesView;
