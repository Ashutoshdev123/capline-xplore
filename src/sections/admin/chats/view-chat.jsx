/* eslint-disable react/prop-types */
import { format } from 'timeago.js';

import SmartToyIcon from '@mui/icons-material/SmartToy';
import { Box, Modal, Avatar, Button, Divider, Typography } from '@mui/material';

import { removeAnnotations, processFormattedText } from '../../../utility';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '80%',
  maxWidth: 800,
  maxHeight: '80vh',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
};

const MessageBubble = ({ message }) => {
  const createMarkup = (content) => ({
    __html: content || '',
  });

  const cleanedResponse = removeAnnotations(message?.message || '');
  const formatedResponse = processFormattedText(cleanedResponse);

  if (!formatedResponse) return '';

  return (
    <Box
      key={message.id}
      sx={{
        display: 'flex',
        gap: 2,
        mb: 2,
        flexDirection: message.role === 'assistant' ? 'row' : 'row-reverse',
      }}
    >
      <Avatar
        sx={{
          bgcolor: message.role === 'assistant' ? 'primary.main' : 'secondary.main',
        }}
      >
        {message.role === 'assistant' ? <SmartToyIcon /> : message.role[0].toUpperCase()}
      </Avatar>
      <Box
        sx={{
          bgcolor: message.role === 'assistant' ? 'grey.100' : 'primary.light',
          color: message.role === 'assistant' ? 'text.primary' : 'white',
          p: 2,
          borderRadius: 2,
          maxWidth: '70%',
        }}
      >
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
        {/* <Typography variant="body1">{createMarkup(formatedResponse)}</Typography> */}
        <Typography variant="caption" sx={{ mt: 1, opacity: 0.7 }}>
          {format(message.createdAt)}
        </Typography>
      </Box>
    </Box>
  );
};

const ViewChat = ({ onClose, isOpen, conversation, messages }) => (
  <Modal open={isOpen} onClose={onClose} aria-labelledby="chat-modal-title">
    <Box sx={modalStyle}>
      {conversation && (
        <>
          <Typography
            id="chat-modal-title"
            textTransform="capitalize"
            variant="h6"
            component="h2"
            gutterBottom
          >
            {conversation.title}
          </Typography>
          <Typography
            variant="subtitle1"
            textTransform="capitalize"
            color="text.secondary"
            gutterBottom
          >
            Conversation with {conversation.username}
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Box sx={{ flexGrow: 1, overflow: 'auto', mb: 2 }}>
            {messages?.map((message) => (
              <MessageBubble message={message} conversation={conversation} />
            ))}
          </Box>
          <Divider />
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
            <Button onClick={onClose}>Close</Button>
          </Box>
        </>
      )}
    </Box>
  </Modal>
);

export default ViewChat;
