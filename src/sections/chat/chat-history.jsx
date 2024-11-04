/* eslint-disable react/prop-types */
import React from 'react';

import { styled } from '@mui/material/styles';
import { Add, Search } from '@mui/icons-material';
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

const SidebarContainer = styled(Box)(({ theme }) => ({
  width: '300px',
  borderRight: `1px solid ${theme.palette.divider}`,
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
}));

const ChatHistoryItem = ({ title, snippet, time, isActive }) => (
  <ListItem
    button
    selected={isActive}
    sx={{
      borderRadius: 1,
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
      {time}
    </Typography>
  </ListItem>
);

export default function ChatHistorySidebar() {
  return (
    <SidebarContainer>
      <Box p={2}>
        <IconButton
          color="primary"
          sx={{
            width: '100%',
            borderRadius: 1,
            border: 1,
            borderColor: 'primary.main',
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
        <ChatHistoryItem
          title="Web Development Project"
          snippet="Discussed React component structure..."
          time="2h ago"
          isActive
        />
        <ChatHistoryItem
          title="Python Data Analysis"
          snippet="Explored pandas library for data manipulation..."
          time="Yesterday"
        />
        <ChatHistoryItem
          title="Machine Learning Concepts"
          snippet="Covered basics of neural networks..."
          time="3 days ago"
        />
        {/* Add more ChatHistoryItems as needed */}
      </List>
      <Divider />
    </SidebarContainer>
  );
}
