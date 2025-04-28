/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';

import { styled } from '@mui/material/styles';
import SendIcon from '@mui/icons-material/Send';
import CancelIcon from '@mui/icons-material/Cancel';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import {
  Box,
  Card,
  Fade,
  Grow,
  Zoom,
  Radio,
  Paper,
  Button,
  Divider,
  Tooltip,
  Checkbox,
  TextField,
  FormGroup,
  Typography,
  RadioGroup,
  CardContent,
  CardActions,
  FormControl,
  LinearProgress,
  FormControlLabel,
  CircularProgress,
} from '@mui/material';

// Styled components for enhanced visuals
const StyledCard = styled(Card)(({ theme }) => ({
  minHeight: 400,
  borderRadius: 16,
  boxShadow: '0 12px 24px rgba(0, 0, 0, 0.08), 0 8px 16px rgba(0, 0, 0, 0.06)',
  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.12), 0 12px 20px rgba(0, 0, 0, 0.08)',
  },
  overflow: 'hidden',
}));

const StyledQuestionHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  padding: theme.spacing(3, 3, 4),
  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
  color: theme.palette.primary.contrastText,
  borderRadius: '16px 16px 0 0',
  position: 'relative',
  overflow: 'hidden',
  '&:after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '6px',
    background: `linear-gradient(90deg, transparent, ${theme.palette.primary.light}, transparent)`,
    opacity: 0.6,
  },
}));

const QuestionBadge = styled(Box)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.primary.main,
  borderRadius: 50,
  padding: theme.spacing(0.5, 2),
  fontWeight: 600,
  fontSize: '0.75rem',
  marginBottom: theme.spacing(1),
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
}));

const StyledOptionPaper = styled(Paper)(({ theme, selected }) => ({
  borderRadius: theme.spacing(2),
  transition: 'all 0.3s ease',
  marginBottom: theme.spacing(1.5),
  position: 'relative',
  overflow: 'hidden',
  border: selected ? `2px solid ${theme.palette.primary.main}` : '1px solid transparent',
  backgroundColor: selected ? `${theme.palette.primary.light}15` : theme.palette.background.paper,
  boxShadow: selected
    ? `0 6px 12px ${theme.palette.primary.main}20`
    : '0 3px 6px rgba(0, 0, 0, 0.05)',
  '&:hover': {
    transform: 'translateY(-3px) scale(1.01)',
    boxShadow: selected
      ? `0 8px 16px ${theme.palette.primary.main}30`
      : '0 6px 12px rgba(0, 0, 0, 0.08)',
  },
}));

const OptionItem = styled(FormControlLabel)(({ theme, selected }) => ({
  margin: 0,
  padding: theme.spacing(1.5, 2),
  width: '100%',
  '& .MuiFormControlLabel-label': {
    width: '100%',
    color: selected ? theme.palette.primary.main : theme.palette.text.primary,
    fontWeight: selected ? 500 : 400,
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(2),
    padding: theme.spacing(1.5),
    transition: 'all 0.3s ease',
    backgroundColor: theme.palette.background.paper,
    '&:hover': {
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },
    '&.Mui-focused': {
      boxShadow: `0 6px 12px ${theme.palette.primary.main}25`,
    },
  },
}));

const ActionButton = styled(Button)(({ theme, colortype }) => {
  const colors = {
    primary: {
      bg: theme.palette.primary.main,
      hover: theme.palette.primary.dark,
      text: theme.palette.primary.contrastText,
    },
    secondary: {
      bg: theme.palette.grey[200],
      hover: theme.palette.grey[300],
      text: theme.palette.text.primary,
    },
    error: {
      bg: theme.palette.error.main,
      hover: theme.palette.error.dark,
      text: theme.palette.error.contrastText,
    },
  };

  const color = colors[colortype || 'primary'];

  return {
    backgroundColor: color.bg,
    color: color.text,
    borderRadius: theme.spacing(2),
    padding: theme.spacing(1, 3),
    transition: 'all 0.3s ease',
    fontWeight: 500,
    '&:hover': {
      backgroundColor: color.hover,
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    },
    '&.Mui-disabled': {
      backgroundColor: theme.palette.action.disabledBackground,
      color: theme.palette.action.disabled,
    },
  };
});

const ProgressIndicator = styled(Box)(({ theme, value }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: 4,
  backgroundColor: theme.palette.background.paper,
  '&:after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: `${value}%`,
    backgroundColor: theme.palette.primary.main,
    transition: 'width 0.4s ease-in-out',
  },
}));

/**
 * Enhanced QuestionCard component with improved UI and interactions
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
  const [focused, setFocused] = useState(false);
  const [hoveredOption, setHoveredOption] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [animateSuccess, setAnimateSuccess] = useState(false);

  useEffect(() => {
    // Set interaction flag when answer changes
    if (answer !== undefined && answer !== null) {
      setHasInteracted(true);
    }
  }, [answer]);

  if (!question) return null;

  // Check if answer exists or is boolean false
  const hasAnswer =
    answer !== undefined && answer !== null && (answer !== '' || typeof answer === 'boolean');

  // Handle submit with animation
  const handleSubmitWithAnimation = (questionId) => {
    setAnimateSuccess(true);
    setTimeout(() => {
      onSubmit(questionId);
      setAnimateSuccess(false);
    }, 300);
  };

  // Render appropriate UI based on question type
  const renderQuestionInput = () => {
    switch (question.type) {
      case 'SINGLE_SELECT':
        return (
          <FormControl component="fieldset" fullWidth margin="normal">
            <RadioGroup
              value={answer || ''}
              onChange={(e) => {
                onChange(question.id, e.target.value);
                setHasInteracted(true);
              }}
            >
              {question.options?.map((option, index) => {
                const isSelected = answer === option.value;
                const isHovered = hoveredOption === option.value;

                return (
                  <Grow
                    in
                    key={option.value}
                    timeout={400 + index * 100}
                    style={{ transformOrigin: '0 0 0' }}
                  >
                    <StyledOptionPaper
                      elevation={isSelected || isHovered ? 3 : 1}
                      selected={isSelected}
                      onMouseEnter={() => setHoveredOption(option.value)}
                      onMouseLeave={() => setHoveredOption(null)}
                    >
                      <OptionItem
                        value={option.value}
                        selected={isSelected}
                        control={
                          <Radio
                            color="primary"
                            sx={{
                              '&.Mui-checked': {
                                transform: 'scale(1.1)',
                              },
                            }}
                          />
                        }
                        label={
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              width: '100%',
                            }}
                          >
                            <Typography variant="body1">{option.text}</Typography>
                            {isSelected && (
                              <Fade in>
                                <CheckCircleOutlineIcon
                                  color="primary"
                                  fontSize="small"
                                  sx={{ ml: 1 }}
                                />
                              </Fade>
                            )}
                          </Box>
                        }
                      />
                    </StyledOptionPaper>
                  </Grow>
                );
              })}
            </RadioGroup>
          </FormControl>
        );

      case 'MULTI_SELECT':
        return (
          <FormGroup>
            {question.options?.map((option, index) => {
              const isSelected = (answer || []).includes(option.value);
              const isHovered = hoveredOption === option.value;

              return (
                <Grow
                  in
                  key={option.value}
                  timeout={400 + index * 100}
                  style={{ transformOrigin: '0 0 0' }}
                >
                  <StyledOptionPaper
                    elevation={isSelected || isHovered ? 3 : 1}
                    selected={isSelected}
                    onMouseEnter={() => setHoveredOption(option.value)}
                    onMouseLeave={() => setHoveredOption(null)}
                  >
                    <OptionItem
                      selected={isSelected}
                      control={
                        <Checkbox
                          checked={isSelected}
                          onChange={() => {
                            onChange(question.id, option.value, true);
                            setHasInteracted(true);
                          }}
                          color="primary"
                          sx={{
                            '&.Mui-checked': {
                              transform: 'scale(1.1)',
                            },
                          }}
                        />
                      }
                      label={
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            width: '100%',
                          }}
                        >
                          <Typography variant="body1">{option.text}</Typography>
                          {isSelected && (
                            <Fade in>
                              <CheckCircleOutlineIcon
                                color="primary"
                                fontSize="small"
                                sx={{ ml: 1 }}
                              />
                            </Fade>
                          )}
                        </Box>
                      }
                    />
                  </StyledOptionPaper>
                </Grow>
              );
            })}
          </FormGroup>
        );

      case 'TEXT':
        return (
          <Grow in timeout={600}>
            <StyledTextField
              fullWidth
              multiline
              rows={4}
              variant="outlined"
              value={answer || ''}
              onChange={(e) => {
                onChange(question.id, e.target.value);
                setHasInteracted(true);
              }}
              margin="normal"
              placeholder="Type your answer here..."
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              sx={{
                mt: 3,
                transition: 'transform 0.3s ease',
                transform: focused ? 'scale(1.01)' : 'scale(1)',
              }}
            />
          </Grow>
        );

      case 'BOOLEAN':
        return (
          <FormControl component="fieldset" fullWidth margin="normal">
            <RadioGroup
              row
              value={answer?.toString() || ''}
              onChange={(e) => {
                onChange(question.id, e.target.value === 'true');
                setHasInteracted(true);
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', gap: 3 }}>
                <Grow in timeout={500}>
                  <StyledOptionPaper
                    elevation={answer === true ? 3 : 1}
                    selected={answer === true}
                    sx={{
                      width: '45%',
                      textAlign: 'center',
                      borderRadius: 4,
                    }}
                    onMouseEnter={() => setHoveredOption('true')}
                    onMouseLeave={() => setHoveredOption(null)}
                  >
                    <OptionItem
                      value="true"
                      selected={answer === true}
                      control={
                        <Radio
                          color="primary"
                          sx={{
                            '&.Mui-checked': {
                              transform: 'scale(1.1)',
                            },
                          }}
                        />
                      }
                      label={
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '100%',
                          }}
                        >
                          <Typography variant="body1" fontWeight={answer === true ? 600 : 400}>
                            Yes
                          </Typography>
                          {answer === true && (
                            <Fade in>
                              <CheckCircleOutlineIcon
                                color="primary"
                                fontSize="small"
                                sx={{ ml: 1 }}
                              />
                            </Fade>
                          )}
                        </Box>
                      }
                    />
                  </StyledOptionPaper>
                </Grow>

                <Grow in timeout={700}>
                  <StyledOptionPaper
                    elevation={answer === false ? 3 : 1}
                    selected={answer === false}
                    sx={{
                      width: '45%',
                      textAlign: 'center',
                      borderRadius: 4,
                    }}
                    onMouseEnter={() => setHoveredOption('false')}
                    onMouseLeave={() => setHoveredOption(null)}
                  >
                    <OptionItem
                      value="false"
                      selected={answer === false}
                      control={
                        <Radio
                          color="primary"
                          sx={{
                            '&.Mui-checked': {
                              transform: 'scale(1.1)',
                            },
                          }}
                        />
                      }
                      label={
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '100%',
                          }}
                        >
                          <Typography variant="body1" fontWeight={answer === false ? 600 : 400}>
                            No
                          </Typography>
                          {answer === false && (
                            <Fade in>
                              <CheckCircleOutlineIcon
                                color="primary"
                                fontSize="small"
                                sx={{ ml: 1 }}
                              />
                            </Fade>
                          )}
                        </Box>
                      }
                    />
                  </StyledOptionPaper>
                </Grow>
              </Box>
            </RadioGroup>
          </FormControl>
        );

      default:
        return <Typography color="error">Unsupported question type: {question.type}</Typography>;
    }
  };

  return (
    <Box sx={{ px: 2 }}>
      <Zoom in timeout={500}>
        <StyledCard>
          <ProgressIndicator value={(questionNumber / 10) * 100} />

          <StyledQuestionHeader>
            <QuestionBadge>Question {questionNumber}</QuestionBadge>
            <Typography variant="h5" fontWeight={500}>
              {question.text}
            </Typography>
            <Typography variant="subtitle2" sx={{ opacity: 0.9, mt: 1 }}>
              {question.type === 'SINGLE_SELECT' && 'Please select one option'}
              {question.type === 'MULTI_SELECT' && 'You may select multiple options'}
              {question.type === 'TEXT' && 'Please provide a detailed response'}
              {question.type === 'BOOLEAN' && 'Please select Yes or No'}
            </Typography>
          </StyledQuestionHeader>

          <CardContent sx={{ p: 4 }}>
            {renderQuestionInput()}

            {hasInteracted && !hasAnswer && (
              <Fade in>
                <Typography
                  color="error"
                  variant="caption"
                  sx={{ display: 'block', mt: 2, textAlign: 'center' }}
                >
                  Please provide an answer before continuing
                </Typography>
              </Fade>
            )}
          </CardContent>

          <Divider
            sx={{
              '&::before, &::after': {
                borderColor: 'primary.light',
              },
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Response
            </Typography>
          </Divider>

          <CardActions
            sx={{
              justifyContent: 'space-between',
              p: 3,
              backgroundColor: 'rgba(0, 0, 0, 0.02)',
            }}
          >
            <Box>
              <Tooltip title="Go back to previous question" arrow>
                <span>
                  <Button
                    variant="outlined"
                    onClick={onBack}
                    disabled={isSubmitting}
                    startIcon={<ArrowBackIcon />}
                    sx={{
                      mr: 1.5,
                      borderRadius: 2,
                      transition: 'all 0.2s',
                      '&:hover': {
                        transform: 'translateX(-3px)',
                      },
                    }}
                  >
                    Back
                  </Button>
                </span>
              </Tooltip>

              <Tooltip title="Cancel this session" arrow>
                <span>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={onAbort}
                    disabled={isSubmitting}
                    startIcon={<CancelIcon />}
                    sx={{
                      borderRadius: 2,
                      borderColor: 'error.main',
                      '&:hover': {
                        backgroundColor: 'error.main',
                        color: 'error.contrastText',
                      },
                    }}
                  >
                    Abort Session
                  </Button>
                </span>
              </Tooltip>
            </Box>

            <Button
              variant="contained"
              color="primary"
              onClick={() => handleSubmitWithAnimation(question.id)}
              disabled={!hasAnswer || isSubmitting || animateSuccess}
              endIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
              sx={{
                py: 1,
                px: 3,
                borderRadius: 2,
                fontWeight: 500,
                transition: 'all 0.3s',
                background: `linear-gradient(45deg, ${(theme) => theme.palette.primary.main}, ${(theme) => theme.palette.primary.dark})`,
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
                '&:hover': {
                  boxShadow: '0 6px 15px rgba(0, 0, 0, 0.25)',
                  transform: 'translateY(-3px)',
                },
                '&.Mui-disabled': {
                  background: '#e0e0e0',
                },
              }}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Answer'}
            </Button>
          </CardActions>

          {isSubmitting && (
            <LinearProgress
              sx={{
                height: 4,
                backgroundImage: 'linear-gradient(to right, #E0F7FA, #B2EBF2, #80DEEA, #4DD0E1)',
              }}
            />
          )}
        </StyledCard>
      </Zoom>
    </Box>
  );
};

export default QuestionCard;
