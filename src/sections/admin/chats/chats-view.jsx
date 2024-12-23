/* eslint-disable no-nested-ternary */
/* eslint-disable react-hooks/exhaustive-deps */

import { format } from 'timeago.js';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import VisibilityIcon from '@mui/icons-material/Visibility';
import {
  Box,
  Paper,
  Table,
  Stack,
  Button,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  Autocomplete,
  TableContainer,
  TablePagination,
} from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { USER_ACTIONS } from 'src/redux/user/action';
import { GPT_CHAT_ACTIONS } from 'src/redux/gpt-chat/action';

import ViewChat from './view-chat';

const ChatList = () => {
  // State management
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState();
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState();
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const debounce = useDebounce(searchQuery, 500);
  const userDebounce = useDebounce(userSearchQuery, 500);
  const dispatch = useDispatch();
  const { allUsers } = useSelector((reducers) => reducers.userReducer);
  const {
    allConversations,
    messages: chatData,
    pagination,
  } = useSelector((reducers) => reducers.gptChatReducer);

  // ***********************************************************************************
  // ******************** Conversations and pagination logic ***************************
  // ***********************************************************************************
  const onChangeRowsPerPage = (perPage) => {
    dispatch({
      type: GPT_CHAT_ACTIONS.UPDATE_PAGINATION,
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
      type: GPT_CHAT_ACTIONS.UPDATE_PAGINATION,
      payload: {
        pagination: {
          ...pagination,
          currentPage: page,
        },
      },
    });
  };
  const fetchAllConversations = () => {
    dispatch({
      type: GPT_CHAT_ACTIONS.GET_ALL_CONVERSATIONS,
      payload: {
        queryParams: {
          perPage: pagination?.perPage || 10,
          page: pagination?.currentPage || 1,
          userId: selectedUser?.id,
          query: searchQuery || undefined,
        },
      },
    });
  };

  // ***********************************************************************************
  // ************************* users and messages  logic ********************************
  // ***********************************************************************************
  const fetchMessages = (conversationId) => {
    if (conversationId)
      dispatch({
        type: GPT_CHAT_ACTIONS.GET_USER_MESSAGES,
        payload: {
          queryParams: {
            conversationId,
          },
          cb: () => {
            setModalOpen(true);
          },
        },
      });
  };

  const fetchAllUsers = () => {
    dispatch({
      type: USER_ACTIONS.GET_ALL_USERS,
      payload: {
        body: {
          type: 'admins',
        },
        queryParams: {
          query: userSearchQuery,
        },
      },
    });
  };

  const handleViewConversation = async (conversation) => {
    setMessages([]);
    fetchMessages(conversation.id);
    setSelectedConversation(conversation);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedConversation(null);
  };

  // ***********************************************************************************
  // ****************************** useEffect Hooks ************************************
  // ***********************************************************************************

  useEffect(() => {
    fetchAllUsers();
  }, [userDebounce]);

  useEffect(() => {
    setConversations(allConversations);
  }, [allConversations]);

  useEffect(() => {
    fetchAllConversations();
  }, [pagination.perPage, pagination.currentPage, selectedUser, debounce]);

  useEffect(() => {
    if (chatData?.messages?.length) setMessages(chatData.messages);
  }, [chatData]);

  useEffect(() => {
    if (allUsers?.length) setUsers(allUsers);
  }, [allUsers]);

  return (
    <Box sx={{ width: '100%', p: 3 }}>
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        {/* User filter dropdown */}
        <Autocomplete
          sx={{ width: 300 }}
          getOptionLabel={(option) => option.name}
          options={users}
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
                <Box>{option.name}</Box>
                <Box sx={{ fontSize: 12, color: 'gray' }}>{option.email}</Box>
              </Box>
            </li>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Filter by User"
              value={userSearchQuery}
              onChange={(e) => setUserSearchQuery(e.target.value)}
              variant="outlined"
              size="small"
            />
          )}
          value={selectedUser}
          onChange={(event, newValue) => {
            setSelectedUser(newValue);
          }}
          isOptionEqualToValue={(option, value) => option.username === value.username}
        />

        {/* Title search input */}
        <TextField
          sx={{ width: 300 }}
          label="Search by Title"
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </Stack>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="chat list table">
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {conversations?.map((conversation) => (
              <TableRow key={conversation.id}>
                <TableCell sx={{ textTransform: 'capitalize' }}>
                  {conversation?.title
                    ? conversation?.title?.length < 20
                      ? conversation.title
                      : `${conversation?.title?.substr(0, 20)}...`
                    : 'NA'}
                </TableCell>
                <TableCell>{conversation.username}</TableCell>
                <TableCell>{format(conversation.startTime)}</TableCell>
                <TableCell align="right">
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<VisibilityIcon />}
                    onClick={() => handleViewConversation(conversation)}
                  >
                    View Chat
                  </Button>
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

      {/* Chat Modal */}
      <ViewChat
        onClose={handleCloseModal}
        isOpen={modalOpen}
        conversation={selectedConversation}
        messages={messages}
      />
    </Box>
  );
};

export default ChatList;
