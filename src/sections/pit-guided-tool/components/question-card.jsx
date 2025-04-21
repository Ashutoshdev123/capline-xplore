/* eslint-disable react/prop-types */
import React from 'react';

import { styled } from '@mui/material/styles';
import {
  Box,
  Card,
  Radio,
  Paper,
  Button,
  Divider,
  Checkbox,
  TextField,
  FormGroup,
  Typography,
  RadioGroup,
  CardContent,
  CardActions,
  FormControl,
  FormControlLabel,
  CircularProgress,
} from '@mui/material';

// Styled components for better visuals
const StyledCard = styled(Card)(({ theme }) => ({
  minHeight: 400,
  borderRadius: 16,
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
  },
}));

const StyledQuestionHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  borderRadius: '16px 16px 0 0',
}));

const OptionItem = styled(FormControlLabel)(({ theme }) => ({
  margin: theme.spacing(1, 0),
  padding: theme.spacing(1.5),
  borderRadius: 8,
  width: '100%',
  transition: 'background-color 0.2s ease',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

/**
 * QuestionCard component to render different types of questions
 * @param {Object} props
 * @param {Object} props.question - The question object
 * @param {Object} props.answer - The current answer
 * @param {Function} props.onChange - Function to call when answer changes
 * @param {Function} props.onSubmit - Function to call when submitting
 * @param {Function} props.onBack - Function to call to go back
 * @param {Function} props.onAbort - Function to call to abort session
 * @param {Boolean} props.isSubmitting - Whether submission is in progress
 * @param {Number} props.questionNumber - The question number
 */
const QuestionCard = ({
  question,
  answer,
  onChange,
  onSubmit,
  onBack,
  onAbort,
  isSubmitting,
  questionNumber,
}) => {
  if (!question) return null;
  console.log('###question form card', question);

  // Check if answer exists or is boolean false
  const hasAnswer =
    answer !== undefined && answer !== null && (answer !== '' || typeof answer === 'boolean');

  // Render appropriate UI based on question type
  const renderQuestionInput = () => {
    switch (question.type) {
      case 'SINGLE_SELECT':
        return (
          <FormControl component="fieldset" fullWidth margin="normal">
            <RadioGroup
              value={answer || ''}
              onChange={(e) => onChange(question.id, e.target.value)}
            >
              {question.options?.map((option) => (
                <Paper key={option.value} elevation={1} sx={{ mb: 1, borderRadius: 2 }}>
                  <OptionItem
                    value={option.value}
                    control={<Radio color="primary" />}
                    label={<Typography variant="body1">{option.label}</Typography>}
                  />
                </Paper>
              ))}
            </RadioGroup>
          </FormControl>
        );

      case 'MULTI_SELECT':
        return (
          <FormGroup>
            {question.options?.map((option) => (
              <Paper key={option.value} elevation={1} sx={{ mb: 1, borderRadius: 2 }}>
                <OptionItem
                  control={
                    <Checkbox
                      checked={(answer || []).includes(option.value)}
                      onChange={() => onChange(question.id, option.value, true)}
                      color="primary"
                    />
                  }
                  label={<Typography variant="body1">{option.label}</Typography>}
                />
              </Paper>
            ))}
          </FormGroup>
        );

      case 'TEXT':
        return (
          <TextField
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={answer || ''}
            onChange={(e) => onChange(question.id, e.target.value)}
            margin="normal"
            placeholder="Type your answer here..."
            sx={{ mt: 3 }}
          />
        );

      case 'BOOLEAN':
        return (
          <FormControl component="fieldset" fullWidth margin="normal">
            <RadioGroup
              row
              value={answer?.toString() || ''}
              onChange={(e) => onChange(question.id, e.target.value === 'true')}
            >
              <Paper elevation={1} sx={{ mb: 1, mr: 2, borderRadius: 2, width: '45%' }}>
                <OptionItem
                  value="true"
                  control={<Radio color="primary" />}
                  label={<Typography variant="body1">Yes</Typography>}
                />
              </Paper>
              <Paper elevation={1} sx={{ mb: 1, borderRadius: 2, width: '45%' }}>
                <OptionItem
                  value="false"
                  control={<Radio color="primary" />}
                  label={<Typography variant="body1">No</Typography>}
                />
              </Paper>
            </RadioGroup>
          </FormControl>
        );

      default:
        return <Typography color="error">Unsupported question type: {question.type}</Typography>;
    }
  };

  return (
    <Box sx={{ px: 2 }}>
      <StyledCard>
        <StyledQuestionHeader>
          <Typography variant="subtitle2" gutterBottom>
            Question {questionNumber}
          </Typography>
          <Typography variant="h5">{question.text}</Typography>
        </StyledQuestionHeader>

        <CardContent sx={{ p: 3 }}>{renderQuestionInput()}</CardContent>

        <Divider />

        <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
          <Box>
            <Button variant="outlined" onClick={onBack} disabled={isSubmitting} sx={{ mr: 1 }}>
              Back
            </Button>
            <Button variant="outlined" color="error" onClick={onAbort} disabled={isSubmitting}>
              Abort Session
            </Button>
          </Box>
          <Button
            variant="contained"
            color="primary"
            onClick={() => onSubmit(question.id)}
            disabled={!hasAnswer || isSubmitting}
            endIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </Button>
        </CardActions>
      </StyledCard>
    </Box>
  );
};

export default QuestionCard;
