/* eslint-disable react/prop-types */
// eslint-disable-next-line import/no-extraneous-dependencies
import { format } from 'timeago.js';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { styled, keyframes } from '@mui/material/styles';
import { Add, ChevronLeft, ChevronRight } from '@mui/icons-material';
import { Box, List, Divider, ListItem, Typography, IconButton, ListItemText } from '@mui/material';

import { GPT_CHAT_ACTIONS } from '../../redux/gpt-chat/action';

const SidebarContainer = styled(Box)(({ theme, open }) => ({
  width: '300px',
  borderRight: `1px solid ${theme.palette.divider}`,
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  position: 'absolute',
  backgroundColor: theme.palette.background.paper,
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.standard,
  }),
  transform: open ? 'translateX(0)' : 'translateX(-120%)',
}));

// Add this after your imports
const wiggleAnimation = keyframes`
  0% { transform: translateX(0px); }
  50% { transform: translateX(25px); }
  100% { transform: translateX(0px); }
`;

// Modified ToggleButton component
const ToggleButton = styled(Box)(({ theme, open }) => ({
  position: 'absolute',
  top: '50%',
  cursor: 'pointer',
  left: open ? '290px' : '-8px',
  transition: theme.transitions.create(['left'], {
    duration: theme.transitions.duration.standard,
  }),
  backgroundColor: theme.palette.background.paper,
  borderRadius: '50%',
  width: '24px',
  height: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: theme.shadows[2],
  '& .chevron-icon': {
    animation: `${wiggleAnimation} 2s ease-in-out infinite`,
    animationPlayState: 'paused', // Initially paused
    color: theme.palette.primary.main,
  },
  '&.animate-initially .chevron-icon': {
    animationPlayState: 'running', // Will run when animate-initially class is present
  },
}));

const ChatHistoryItem = ({ title, snippet, time, isActive, conversationId, toggle }) => {
  const dispatch = useDispatch();
  const updateCurrentChat = () => {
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
        background: (theme) => (isActive ? theme.palette.action.selected : 'transparent'),
        textTransform: 'capitalize',
        my: 0.5,
        '&.Mui-selected': {
          backgroundColor: 'action.selected',
        },
        '&:hover': {
          backgroundColor: 'action.hover',
        },
      }}
    >
      <ListItemText
        primary={title?.length < 15 ? title : `${title.substr(0, 15)}...`}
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
  const [shouldAnimate, setShouldAnimate] = useState(true);

  useEffect(() => {
    // Stop animation after 10 seconds
    const timer = setTimeout(() => {
      setShouldAnimate(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    dispatch({ type: GPT_CHAT_ACTIONS.GET_CHAT_HISTORY });
  }, [aiChatData.conversationId, dispatch]);

  const onNewChat = () => {
    dispatch({ type: GPT_CHAT_ACTIONS.CLEAR_CHAT_DATA });
    toggle();
  };

  return (
    <Box sx={{ zIndex: 20 }} position="relative" height="100vh">
      <SidebarContainer open={isOpen}>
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
          {/* <TextField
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
          /> */}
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
      <ToggleButton
        open={isOpen}
        onClick={toggle}
        className={shouldAnimate ? 'animate-initially' : ''}
      >
        {isOpen ? (
          <ChevronLeft className="chevron-icon" sx={{ width: 40, height: 40, marginLeft: 2 }} />
        ) : (
          <ChevronRight className="chevron-icon" sx={{ width: 40, height: 40 }} />
        )}
      </ToggleButton>
    </Box>
  );
}
