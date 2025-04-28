/* eslint-disable no-unused-vars */
/* eslint-disable consistent-return */
/* eslint-disable react-hooks/exhaustive-deps */
import store from 'store';
/* eslint-disable react/prop-types */
import { useDispatch, useSelector } from 'react-redux';
import React, { useRef, useState, useEffect } from 'react';

import { Send } from '@mui/icons-material';
import { alpha, styled } from '@mui/material/styles';
import {
  Box,
  Paper,
  Avatar,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
} from '@mui/material';

import ChatHistorySidebar from '../chat-history';
import GPTLoadingComponent from '../gpt-loading-bar';
import { useChatScroll } from '../../../hooks/use-chat-scroll';
import { GPT_CHAT_ACTIONS } from '../../../redux/gpt-chat/action';
import { removeAnnotations, processFormattedText } from '../../../utility';

const IS_MAINTENANCE_MODE = false;

// Styled components with responsive design
const ChatContainer = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'row',
  // width: '100%',
  height: '100vh',
  position: 'relative',
  [theme.breakpoints.down('sm')]: {
    height: '90vh', // Adjust height for mobile
  },
}));

const StyledMessageBubble = styled(Paper)(({ theme, isUser }) => {
  // Determine background color based on user and theme mode
  let backgroundColor;
  if (isUser) {
    if (theme.palette.mode === 'dark') {
      backgroundColor = theme.palette.primary.dark;
    } else {
      backgroundColor = theme.palette.primary.lighter;
    }
  } else if (theme.palette.mode === 'dark') {
    backgroundColor = theme.palette.grey[800];
  } else {
    backgroundColor = theme.palette.background.default;
  }

  // Determine text color based on user and theme mode
  let textColor;
  if (isUser) {
    if (theme.palette.mode === 'dark') {
      textColor = theme.palette.primary.contrastText;
    } else {
      textColor = theme.palette.primary.dark;
    }
  } else {
    textColor = theme.palette.text.primary;
  }

  // Determine header color based on user and theme mode
  let headerColor;
  if (isUser) {
    if (theme.palette.mode === 'dark') {
      headerColor = theme.palette.primary.light;
    } else {
      headerColor = theme.palette.primary.dark;
    }
  } else {
    headerColor = theme.palette.primary.main;
  }

  return {
    padding: theme.spacing(2),
    maxWidth: isUser ? '70%' : '80%',
    width: 'fit-content',
    marginBottom: theme.spacing(1),
    backgroundColor,
    color: textColor,
    [theme.breakpoints.down('sm')]: {
      maxWidth: '90%',
      fontSize: '0.875rem',
    },
    '& .section-header': {
      fontSize: '1.1em',
      fontWeight: 'bold',
      marginTop: '1em',
      marginBottom: '0.5em',
      color: headerColor,
      [theme.breakpoints.down('sm')]: {
        fontSize: '1rem',
      },
    },
    '& .list-item': {
      marginTop: '0.5em',
      marginBottom: '0.5em',
      paddingLeft: '1em',
    },
    '& strong': {
      fontWeight: 'bold',
    },
  };
});

const MessageBubble = ({ message, isUser }) => {
  const createMarkup = (content) => ({
    __html: content || '',
  });

  const cleanedResponse = removeAnnotations(message?.message || '');
  const formatedResponse = processFormattedText(cleanedResponse);

  return (
    <Box display="flex" justifyContent={isUser ? 'flex-end' : 'flex-start'}>
      {!isUser && (
        <Box
          component="img"
          src="../../../assets/background/PNG-03.png"
          alt="GPT Icon"
          sx={{
            width: 30,
            height: 30,
            borderRadius: '50px',
            position: 'relative',
            marginRight: '8px',
            padding: '2px',
            // border: '1px solid lightgrey',
          }}
        />
      )}
      <StyledMessageBubble elevation={1} isUser={isUser}>
        <Typography
          component="div"
          variant="body2"
          className="message-content"
          dangerouslySetInnerHTML={createMarkup(formatedResponse)}
          sx={{
            '& .list-item': {
              my: 1,
              pl: 2,
            },
            '& .section-header': {
              fontWeight: 'bold',
              fontSize: '1.1rem',
              my: 2,
            },
          }}
        />
        <Typography variant="caption" display="block" textAlign="right">
          {new Date(message.createdAt).toLocaleTimeString()}
        </Typography>
      </StyledMessageBubble>
    </Box>
  );
};

const Header = React.memo(() => (
  <Box
    borderBottom={1}
    borderColor="divider"
    display="flex"
    justifyContent="space-between"
    alignItems="center"
    position="sticky"
    top={0}
    width="100%"
    zIndex={1000}
    bgcolor={(theme) => theme.palette.background.paper}
    p={2}
  >
    <Box display="flex" alignItems="center">
      <Avatar sx={{ mr: 2 }} />
      <Box>
        <Typography variant="subtitle1">Capline GPT</Typography>
        <Typography variant="body2" color="success.main">
          Online
        </Typography>
      </Box>
    </Box>
  </Box>
));

export default function ChatComponent() {
  const dispatch = useDispatch();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const { messagesEndRef, scrollToBottom } = useChatScroll();
  const lastMessageRef = useRef(null); // Track the last message type
  const [isHistoryBarOpen, setHistoryBarOpen] = useState(false);
  const [conversationId, setConversationId] = useState('');

  const toggleHistoryBar = () => setHistoryBarOpen((prev) => !prev);

  const {
    aiChatData,
    aiChatlastMessage,
    messages: chatHistory,
  } = useSelector((reducer) => reducer.gptChatReducer);

  const startConversation = async () => {
    dispatch({
      type: GPT_CHAT_ACTIONS.GET_CONVARSATION_ID,
    });
  };

  useEffect(() => {
    if (!(!messages || messages?.length === 0)) scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newUserMessage = {
      role: 'user',
      message: input,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInput('');
    setIsStreaming(true);

    try {
      const accessToken = store.get('accessToken');

      const response = await fetch(`${import.meta.env.VITE_APP_BASE_URL}/caplinegpt/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          message: input,
          conversationId: aiChatData.conversationId,
        }),
      });

      if (!response.body) throw new Error('ReadableStream not supported in this environment');

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');

      let buffer = '';

      const processStream = async () => {
        const { done, value } = await reader.read();
        if (done) {
          setIsStreaming(false);
          return;
        }

        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split('\n');

        parts.forEach((part, index) => {
          if (index === parts.length - 1) {
            buffer = part;
          } else if (part.startsWith('data:')) {
            const jsonString = part.replace('data:', '').trim();
            try {
              const data = JSON.parse(jsonString);
              if (data.delta) {
                setMessages((prev) => {
                  const lastMessage = prev[prev.length - 1];
                  if (lastMessage?.role === 'assistant') {
                    lastMessage.message += data.delta;
                    return [...prev];
                  }
                  setIsStreaming(false);
                  return [
                    ...prev,
                    {
                      role: 'assistant',
                      message: data.delta,
                      createdAt: new Date().toISOString(),
                    },
                  ];
                });
              }
            } catch (err) {
              console.error('Error parsing JSON:', err);
            }
          }
        });

        scrollToBottom();
        processStream();
      };

      processStream();
    } catch (error) {
      console.error('Error streaming response:', error);
      setIsStreaming(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (aiChatData?.conversationId) handleSend();
    else startConversation();
  };

  const fetchMessages = () => {
    if (aiChatData?.conversationId)
      dispatch({
        type: GPT_CHAT_ACTIONS.GET_USER_MESSAGES,
        payload: {
          queryParams: {
            conversationId: aiChatData?.conversationId || '',
          },
        },
      });
  };

  useEffect(() => {
    fetchMessages();
  }, [aiChatData?.conversationId]);

  useEffect(() => {
    if (!chatHistory || !chatHistory?.messages || chatHistory?.messages?.length === 0) {
      setConversationId('');
    }
    setMessages(chatHistory?.messages?.length === 0 ? [...messages] : chatHistory?.messages || []);
  }, [chatHistory]);

  useEffect(() => {
    if (!conversationId) {
      handleSend();
      setConversationId(aiChatData?.conversationId);
    }
  }, [aiChatData?.conversationId]);

  return (
    <ChatContainer>
      <ChatHistorySidebar isOpen={isHistoryBarOpen} toggle={toggleHistoryBar} />
      <Box
        sx={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Header />
        {IS_MAINTENANCE_MODE && (
          <Box
            position="absolute"
            top="50%"
            left="50%"
            sx={{
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              backgroundColor: (theme) => alpha(theme.palette.warning.lighter, 0.9),
              padding: 3,
              borderRadius: 2,
              border: (theme) => `1px solid ${theme.palette.warning.main}`,
              maxWidth: '90%',
              zIndex: 1000,
            }}
          >
            <Typography variant="h6" color="warning.dark" gutterBottom>
              ⚠️ Apologies for the inconvenience.
            </Typography>
            <Typography color="text.secondary">
              Capline GPT is currently down. We will notify you once it is back up.
            </Typography>
          </Box>
        )}

        <Box flexGrow={1} overflow="auto" p={2}>
          {messages?.map((message, index) => (
            <MessageBubble key={index} message={message} isUser={message.role === 'user'} />
          ))}
          {isStreaming && (
            <Box display="flex" justifyContent="flex-start" my={2}>
              <GPTLoadingComponent />
            </Box>
          )}
          <div ref={messagesEndRef} />
        </Box>

        <Box
          p={2}
          borderTop={1}
          borderColor="divider"
          position="sticky"
          bottom={0}
          bgcolor={(theme) => theme.palette.background.paper}
          width="100%"
        >
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              variant="outlined"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message"
              multiline
              maxRows={6}
              minRows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  handleSubmit(e);
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      color="primary"
                      onClick={handleSubmit}
                      disabled={isStreaming || IS_MAINTENANCE_MODE}
                    >
                      <Send />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              disabled={isStreaming || IS_MAINTENANCE_MODE}
              sx={{
                '& .MuiInputBase-root': {
                  alignItems: 'flex-end',
                  padding: '8px 14px',
                  transition: 'all 0.2s ease',
                },
                '& .MuiInputAdornment-root': {
                  marginTop: '0 !important',
                  marginBottom: '6px',
                  height: 'fit-content',
                },
              }}
            />
          </form>
        </Box>
      </Box>
    </ChatContainer>
  );
}
