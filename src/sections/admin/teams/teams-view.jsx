/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-shadow */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
  Box,
  Menu,
  Table,
  Paper,
  Button,
  Avatar,
  TableRow,
  MenuItem,
  Checkbox,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  IconButton,
  Typography,
  ListItemIcon,
  ListItemText,
  TableContainer,
  InputAdornment,
  TablePagination,
} from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { TEAM_ACTIONS } from 'src/redux/team/action';

const TeamsTable = () => {
  const [teams, setTeams] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [query, setQuery] = useState('');
  const { teams: allTeams, pagination } = useSelector((reducers) => reducers.teamReducer);
  const dispatch = useDispatch();
  const queryDebounceValue = useDebounce(query, 500);

  const handleMenuClick = (event, team) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  const fetchTeamsData = async () => {
    console.log('### FETCHING TEAMS DATA');
    dispatch({
      type: TEAM_ACTIONS.GET_ALL_TEAMS,
      payload: {
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
          query,
        },
      },
    });
  };

  const onChangeRowsPerPage = (perPage) => {
    dispatch({
      type: TEAM_ACTIONS.UPDATE_PAGINATION,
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
    console.log('###', page);
    dispatch({
      type: TEAM_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: page,
        },
      },
    });
  };

  useEffect(() => {
    setTeams(allTeams);
  }, [allTeams]);

  useEffect(() => {
    fetchTeamsData();
  }, [pagination.currentPage, pagination.perPage, queryDebounceValue]);

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" component="h1">
          Teams
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />}>
          New team
        </Button>
      </Box>

      <TextField
        fullWidth
        variant="outlined"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search team..."
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox />
              </TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Updated At</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {teams.map((team) => (
              <TableRow key={team.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ bgcolor: 'primary.light', mr: 2 }}>
                      {team.name.charAt(0).toUpperCase()}
                    </Avatar>
                    <Typography>{team.name}</Typography>
                  </Box>
                </TableCell>
                <TableCell>{team.description}</TableCell>
                <TableCell>{formatDate(team.createdAt)}</TableCell>
                <TableCell>{formatDate(team.updatedAt)}</TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={(event) => handleMenuClick(event, team)}>
                    <MoreVertIcon />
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

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" sx={{ color: 'error.main' }} />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default TeamsTable;
