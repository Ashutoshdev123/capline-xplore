/* eslint-disable react/prop-types */
// eslint-disable-next-line import/no-extraneous-dependencies
import { format } from 'timeago.js';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { styled } from '@mui/material/styles';
import { Add, Search, ChevronLeft, ChevronRight } from '@mui/icons-material';
import {
  Box,
  List,
  Divider,
  ListItem,
  TextField,
  Typography,
  IconButton,
  ListItemText,
  InputAdornment,
} from '@mui/material';

import { GPT_CHAT_ACTIONS } from '../../redux/gpt-chat/action';

const SidebarContainer = styled(Box)(({ theme, open }) => ({
  width: '300px',
  borderRight: `1px solid ${theme.palette.divider}`,
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  position: 'absolute',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.standard,
  }),
  transform: open ? 'translateX(0)' : 'translateX(-120%)',
}));

const ToggleButton = styled(Box)(({ theme, open }) => ({
  position: 'absolute',
  top: '50%',
  cursor: 'pointer',
  left: open ? '290px' : '-8px',
  transition: theme.transitions.create(['left'], {
    duration: theme.transitions.duration.standard,
  }),
}));

const ChatHistoryItem = ({ title, snippet, time, isActive, conversationId, toggle }) => {
  const dispatch = useDispatch();
  const updateCurrentChat = () => {
    // console.log(conversationId);
    dispatch({ type: GPT_CHAT_ACTIONS.SET_CHAT_DATA, payload: { conversationId } });
    toggle();
  };

  return (
    <ListItem
      button
      onClick={updateCurrentChat}
      selected={isActive}
      sx={{
        borderRadius: 1,
        cursor: 'pointer',
        background: isActive ? '#e5e7eb' : '',
        my: 0.5,
        '&.Mui-selected': {
          backgroundColor: 'action.selected',
        },
      }}
    >
      <ListItemText
        primary={title}
        secondary={snippet}
        primaryTypographyProps={{ variant: 'subtitle2', noWrap: true }}
        secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
      />
      <Typography variant="caption" color="text.secondary">
        {format(time)}
      </Typography>
    </ListItem>
  );
};

export default function ChatHistorySidebar({ isOpen, toggle }) {
  const dispatch = useDispatch();
  const { history, aiChatData } = useSelector((reducer) => reducer.gptChatReducer);

  useEffect(() => {
    // will write
    console.log('###STARTING THE FETCH SCRIPT');
    console.log('###', GPT_CHAT_ACTIONS.GET_CHAT_HISTORY);
    dispatch({ type: GPT_CHAT_ACTIONS.GET_CHAT_HISTORY });
  }, [aiChatData.conversationId, dispatch]);

  const onNewChat = () => {
    console.log('HEY SUP');
    dispatch({ type: GPT_CHAT_ACTIONS.CLEAR_CHAT_DATA });
    toggle();
  };

  return (
    <Box sx={{ zIndex: 20 }} position="relative" height="100vh">
      <SidebarContainer sx={{ background: 'white' }} open={isOpen}>
        <Box p={2}>
          <IconButton
            onClick={onNewChat}
            color="primary"
            sx={{
              width: '100%',
              borderRadius: 1,
              border: 1,
              borderColor: 'primary.main',
              marginTop: '5rem',
            }}
          >
            <Add />
            <Typography variant="button" sx={{ ml: 1 }}>
              New Chat
            </Typography>
          </IconButton>
        </Box>
        <Box p={2} borderBottom={1} borderColor="divider">
          <Typography variant="h6" gutterBottom>
            Chat History
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Search conversations..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
        </Box>
        <List sx={{ overflow: 'auto', flexGrow: 1, py: 0 }}>
          {history?.map((historyItem, index) => (
            <ChatHistoryItem
              key={historyItem?.id}
              conversationId={historyItem?.id}
              title={historyItem?.title || `History ${index + 1}`}
              snippet=""
              time={historyItem?.startTime}
              isActive={aiChatData?.conversationId === historyItem?.id}
              toggle={toggle}
            />
          ))}
        </List>
        <Divider />
      </SidebarContainer>
      <ToggleButton open={isOpen} onClick={toggle}>
        {isOpen ? (
          <ChevronLeft sx={{ width: 36, height: 36, marginLeft: 2 }} />
        ) : (
          <ChevronRight sx={{ width: 36, height: 36 }} />
        )}
      </ToggleButton>
    </Box>
  );
}
