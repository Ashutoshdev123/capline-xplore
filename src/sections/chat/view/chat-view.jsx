/* eslint-disable consistent-return */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { useDispatch, useSelector } from 'react-redux';
import React, { useRef, useState, useEffect } from 'react';

import { Send } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import {
  Box,
  Paper,
  Avatar,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
} from '@mui/material';

import TypingEffect from './typing-effect';
import ChatHistorySidebar from '../chat-history';
import GPTLoadingComponent from '../gpt-loading-bar';
import { useChatScroll } from '../../../hooks/use-chat-scroll';
import { GPT_CHAT_ACTIONS } from '../../../redux/gpt-chat/action';
import { removeAnnotations, processFormattedText } from '../../../utility';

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

const StyledMessageBubble = styled(Paper)(({ theme, isUser }) => ({
  padding: theme.spacing(2),
  maxWidth: isUser ? '70%' : '80%', // Adjust width for messages
  width: 'fit-content',
  marginBottom: theme.spacing(1),
  backgroundColor: isUser ? theme.palette.primary.lighter : theme.palette.background.default,
  [theme.breakpoints.down('sm')]: {
    maxWidth: '90%', // Increase bubble width on smaller screens
    fontSize: '0.875rem', // Smaller font size on mobile
  },
  '& .section-header': {
    fontSize: '1.1em',
    fontWeight: 'bold',
    marginTop: '1em',
    marginBottom: '0.5em',
    [theme.breakpoints.down('sm')]: {
      fontSize: '1rem', // Adjust header font size for mobile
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
}));

const MessageBubble = React.memo(({ message, isUser }) => {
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
          src="/favicon/Untitled-1-02.png"
          alt="GPT Icon"
          sx={{
            width: 40,
            height: 40,
            borderRadius: '50px',
            position: 'relative',
            marginRight: '8px',
            padding: '2px',
            border: '1px solid lightgrey',
          }}
        />
      )}
      <StyledMessageBubble elevation={1} isUser={isUser}>
        {message?.isNew ? (
          <TypingEffect
            text={message?.message || ''}
            onComplete={() => {}} // Optional: Action on completion
          />
        ) : (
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
        )}
        <Typography variant="caption" display="block" textAlign="right">
          {new Date(message.createdAt).toLocaleTimeString()}
        </Typography>
      </StyledMessageBubble>
    </Box>
  );
});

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
    bgcolor="white"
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
  const [isLoading, setIsLoading] = useState(false);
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

  useEffect(() => {
    if (!aiChatlastMessage) return;

    const cleanedResponse = removeAnnotations(aiChatlastMessage);
    const processedResponse = processFormattedText(cleanedResponse);

    const assistantMessage = {
      role: 'assistant',
      message: processedResponse,
      createdAt: new Date().toISOString(),
      isNew: true,
    };
    setMessages((prevMessages) => [...prevMessages, assistantMessage]);
    setIsLoading(false);

    // Only scroll if the last message was from the assistant
    if (lastMessageRef.current === 'assistant') {
      scrollToBottom();
    }
    lastMessageRef.current = 'assistant';
  }, [aiChatlastMessage, scrollToBottom]);

  const getResponse = async () => {
    if (!input.trim()) return;
    const newMessage = {
      role: 'user',
      message: input,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newMessage]);
    setInput('');
    setIsLoading(true);

    // Send user message but don’t trigger scroll yet
    lastMessageRef.current = 'user';

    dispatch({
      type: GPT_CHAT_ACTIONS.GET_MESSAGE_BY_CONVERSATION_ID,
      payload: {
        body: {
          conversationId: aiChatData.conversationId,
          messages: input,
        },
        prevResponse: aiChatlastMessage,
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (aiChatData?.conversationId) getResponse();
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
      getResponse();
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

        <Box flexGrow={1} overflow="auto" p={2}>
          {messages?.map((message, index) => (
            <MessageBubble key={index} message={message} isUser={message.role === 'user'} />
          ))}
          {isLoading && (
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
          bgcolor="white"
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
                    <IconButton color="primary" onClick={handleSubmit} disabled={isLoading}>
                      <Send />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              disabled={isLoading}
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
