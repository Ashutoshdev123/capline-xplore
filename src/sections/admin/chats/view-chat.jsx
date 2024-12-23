/* eslint-disable no-nested-ternary */
/* eslint-disable react/prop-types */
import { format } from 'timeago.js';

import { alpha } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import { Box, Modal, Paper, Avatar, IconButton, Typography } from '@mui/material';

import { removeAnnotations, processFormattedText } from 'src/utility';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '85%',
  maxWidth: 900,
  maxHeight: '85vh',
  bgcolor: 'background.paper',
  boxShadow: 24,
  borderRadius: 3,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
};

const MessageBubble = ({ message, conversation }) => {
  const createMarkup = (content) => ({ __html: content || '' });
  const cleanedResponse = removeAnnotations(message?.message || '');
  const formatedResponse = processFormattedText(cleanedResponse);

  if (!formatedResponse) return '';

  const isAssistant = message.role === 'assistant';

  return (
    <Box
      key={message.id}
      sx={{
        display: 'flex',
        gap: 2,
        mb: 2.5,
        flexDirection: isAssistant ? 'row' : 'row-reverse',
        '&:hover': {
          '& .message-time': {
            opacity: 1,
          },
        },
      }}
    >
      <Avatar
        sx={{
          width: 40,
          height: 40,
          bgcolor: isAssistant ? 'primary.main' : 'secondary.main',
          boxShadow: (theme) => `0 2px 8px ${alpha(theme.palette.common.black, 0.15)}`,
          ...(isAssistant ? {} : { src: conversation.profilePicture }),
        }}
      >
        {isAssistant && <SmartToyIcon />}
      </Avatar>

      <Box
        sx={{
          position: 'relative',
          bgcolor: isAssistant ? alpha('#E8EAF6', 0.7) : 'primary.main',
          color: isAssistant ? 'text.primary' : 'white',
          p: 2.5,
          borderRadius: 3,
          maxWidth: '70%',
          boxShadow: (theme) => `0 2px 12px ${alpha(theme.palette.common.black, 0.08)}`,
          transition: 'all 0.2s ease',
          '&:hover': {
            boxShadow: (theme) => `0 4px 16px ${alpha(theme.palette.common.black, 0.12)}`,
          },
        }}
      >
        <Typography
          component="div"
          variant="body1"
          className="message-content"
          dangerouslySetInnerHTML={createMarkup(formatedResponse)}
          sx={{
            lineHeight: 1.6,
            '& .list-item': {
              my: 1.5,
              pl: 2,
            },
            '& .section-header': {
              fontWeight: 600,
              fontSize: '1.1rem',
              my: 2,
              color: isAssistant ? 'primary.main' : 'inherit',
            },
          }}
        />
        <Typography
          variant="caption"
          className="message-time"
          sx={{
            display: 'block',
            textAlign: isAssistant ? 'left' : 'right',
            mt: 1,
            opacity: 0.5,
            transition: 'opacity 0.2s ease',
          }}
        >
          {format(message.createdAt)}
        </Typography>
      </Box>
    </Box>
  );
};

const ViewChat = ({ onClose, isOpen, conversation, messages }) => (
  <Modal
    open={isOpen}
    onClose={onClose}
    aria-labelledby="chat-modal-title"
    sx={{
      '& .MuiBackdrop-root': {
        backdropFilter: 'blur(4px)',
      },
    }}
  >
    <Paper sx={modalStyle}>
      <Box
        sx={{
          p: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography
            id="chat-modal-title"
            textTransform="capitalize"
            variant="h5"
            component="h2"
            fontWeight="600"
            gutterBottom
          >
            {conversation?.title
              ? conversation?.title?.length < 60
                ? conversation.title
                : `${conversation?.title?.substr(0, 60)}...`
              : 'NA'}
          </Typography>
          <Typography variant="subtitle2" textTransform="capitalize" color="text.secondary">
            Conversation with {conversation?.username}
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{
            color: 'text.secondary',
            '&:hover': {
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <Box
        sx={{
          flexGrow: 1,
          overflow: 'auto',
          p: 3,
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            bgcolor: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
            borderRadius: '4px',
            '&:hover': {
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.2),
            },
          },
        }}
      >
        {messages?.map((message) => (
          <MessageBubble key={message.id} message={message} conversation={conversation} />
        ))}
      </Box>
    </Paper>
  </Modal>
);

export default ViewChat;
