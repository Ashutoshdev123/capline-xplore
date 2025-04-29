/* eslint-disable no-else-return */
/* eslint-disable no-shadow */
/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useDispatch, useSelector } from 'react-redux';
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useRef, useState, useEffect } from 'react';

import { styled } from '@mui/material/styles';
import HomeIcon from '@mui/icons-material/Home';
import CallEndIcon from '@mui/icons-material/CallEnd';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import {
  Box,
  Fade,
  Zoom,
  Step,
  Alert,
  Button,
  Dialog,
  Stepper,
  Backdrop,
  Snackbar,
  StepLabel,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from '@mui/material';

import './components/style.css'; // Import custom slider styles

import { PATIENT_ACTIONS } from 'src/redux/patient/action';
import { PIT_GT_ACTIONS } from 'src/redux/pit-guided-tool/action';

import QuestionCard from './components/question-card';
import PatientInfoCard from './components/patient-info-card';
import PatientTypeCard from './components/patient-type-card';
import SessionCompleteCard from './components/session-completed-card';

// Styled components for better UI
const PageContainer = styled(Box)(({ theme }) => ({
  // width: 'calc(100% - 225px)', // Adjusted width to account for sidebar (assuming sidebar is 225px)
  // marginLeft: '225px', // Add margin to align with sidebar width
  padding: theme.spacing(4),
  backgroundColor: theme.palette.mode === 'dark' ? '#121212' : '#F8F9FA',
  minHeight: '100vh',
  backgroundImage: theme.palette.mode === 'dark'
    ? 'radial-gradient(circle at 10% 20%, rgba(30, 41, 59, 0.4) 0%, rgba(30, 41, 59, 0.2) 90.2%)'
    : 'radial-gradient(circle at 10% 20%, rgba(216, 241, 230, 0.46) 0%, rgba(233, 226, 226, 0.28) 90.2%)',
  color: theme.palette.mode === 'dark' ? theme.palette.text.primary : 'inherit',
  transition: 'background-color 0.3s ease, background-image 0.3s ease',
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  fontWeight: 600,
  position: 'relative',
  display: 'inline-block',
  color: theme => theme.palette.mode === 'dark' ? theme.palette.primary.light : theme.palette.text.primary,
  '&:after': {
    content: '""',
    position: 'absolute',
    bottom: -8,
    left: 0,
    width: '60px',
    height: '4px',
    backgroundColor: theme.palette.primary.main,
    borderRadius: '2px',
  },
}));

const SliderContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  margin: '0 auto',
  marginTop: theme.spacing(2),
  maxWidth: 900,
  borderRadius: theme.spacing(3),
  overflow: 'visible',
}));

const NavigationButton = styled(Button)(({ theme, direction }) => ({
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  zIndex: 10,
  ...(direction === 'prev' ? { left: -90 } : { right: -90 }),
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.primary.main,
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  borderRadius: theme.spacing(6),
  padding: theme.spacing(1.5, 2.5),
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
    transform: 'translateY(-50%) scale(1.05)',
  },
  '&.Mui-disabled': {
    backgroundColor: theme.palette.action.disabledBackground,
    color: theme.palette.action.disabled,
  },
}));

const StyledStepper = styled(Stepper)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  padding: theme.spacing(2, 4),
  borderRadius: theme.spacing(2),
  backgroundColor: theme.palette.mode === 'dark'
    ? 'rgba(30, 30, 30, 0.7)'
    : 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(10px)',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 4px 12px rgba(0, 0, 0, 0.15)'
    : '0 4px 12px rgba(0, 0, 0, 0.05)',
  '& .MuiStepLabel-label': {
    color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'inherit'
  },
  '& .MuiStepIcon-root': {
    color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.3)'
  },
  '& .MuiStepIcon-root.Mui-active': {
    color: theme.palette.mode === 'dark' ? theme.palette.primary.light : theme.palette.primary.main
  },
  '& .MuiStepIcon-root.Mui-completed': {
    color: theme.palette.mode === 'dark' ? theme.palette.success.light : theme.palette.success.main
  },
  transition: 'background-color 0.3s ease, box-shadow 0.3s ease'
}));

const StyledStep = styled(Step)(({ theme }) => ({
  '& .MuiStepLabel-root': {
    transition: 'all 0.3s ease',
  },
  '& .MuiStepLabel-label': {
    marginTop: theme.spacing(0.5),
  },
  '& .MuiStepLabel-label.Mui-active': {
    color: theme.palette.primary.main,
    fontWeight: 600,
  },
  '& .MuiStepLabel-iconContainer': {
    paddingRight: theme.spacing(1),
  },
}));

const LoadingBackdrop = styled(Backdrop)(({ theme }) => ({
  color: theme.palette.primary.main,
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(4px)',
}));

const StyledAlert = styled(Alert)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  marginBottom: theme.spacing(4),
  padding: theme.spacing(1.5, 2),
  '& .MuiAlert-icon': {
    fontSize: 24,
  },
  '& .MuiAlert-message': {
    fontSize: '0.95rem',
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  backgroundColor: theme.palette.error.light,
  color: theme.palette.error.dark,
  fontWeight: 600,
  padding: theme.spacing(2, 3),
}));

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: 16,
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.2)',
    overflow: 'hidden',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(1.5),
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },
    '&.Mui-focused': {
      boxShadow: `0 4px 12px ${theme.palette.primary.main}25`,
    },
  },
}));

/**
 * Enhanced GTCallFlowView component with improved visuals and UX
 */
const GTCallFlowView = () => {
  const dispatch = useDispatch();
  const sliderRef = useRef(null);

  // Selectors
  const { userDetails } = useSelector((reducers) => reducers.authReducer);
  const {
    session,
    response,
    responseLoading,
    sessionLoading,
    submittingResponse,
    creatingSession,
    abortingSession,
    completingSession,
    error,
  } = useSelector((reducers) => reducers.pitGtReducer);
  const { officeData } = useSelector((reducers) => reducers.patientReducer);

  // States
  const [activeStep, setActiveStep] = useState(0);
  const [patientInfo, setPatientInfo] = useState({
    patientName: '',
    patientNumber: '',
    officeId: '',
    patientId: '',
  });
  const [patientInfoErrors, setPatientInfoErrors] = useState({});
  const [patientType, setPatientType] = useState('');
  const [currentSession, setCurrentSession] = useState(null);
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCompletionCard, setShowCompletionCard] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [notificationMessage, setNotificationMessage] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  // Abort dialog states
  const [abortDialogOpen, setAbortDialogOpen] = useState(false);
  const [abortReason, setAbortReason] = useState('');
  const [abortReasonError, setAbortReasonError] = useState('');

  // Determine steps for progress stepper
  const getSteps = () => {
    const steps = ['Patient Information', 'Patient Type'];

    // Add question steps
    currentQuestions.forEach((q, index) => {
      steps.push(`Question ${index + 1}`);
    });

    // Add completion step if needed
    if (showCompletionCard) {
      steps.push('Complete');
    }

    return steps;
  };

  // Slider settings with enhanced options
  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: '0px',
    draggable: false,
    swipe: false,
    arrows: false,
    beforeChange: (current, next) => setActiveStep(next),
    adaptiveHeight: true,
    className: 'center-mode-slider',
    fade: true, // Add fade transition effect
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)', // Smooth cubic bezier transition
  };

  // Load initial data - offices
  useEffect(() => {
    loadOffices();
  }, []);

  const loadOffices = () => {
    setLoadingMessage('Loading offices...');
    dispatch({
      type: PATIENT_ACTIONS.GET_OFFICES,
      payload: {
        queryParams: {},
      },
    });
  };

  // Clear loading message when offices are loaded
  useEffect(() => {
    if (officeData && officeData.length > 0) {
      setLoadingMessage('');
      showNotificationMessage('Offices loaded successfully');
    }
  }, [officeData]);

  // Display notification message
  const showNotificationMessage = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);

    // Auto hide after 4 seconds
    setTimeout(() => {
      setShowNotification(false);
    }, 4000);
  };

  // Handle patient info changes
  const handlePatientInfoChange = (e) => {
    const { name, value } = e.target;
    setPatientInfo((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (patientInfoErrors[name]) {
      setPatientInfoErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  // Validate patient info
  const validatePatientInfo = () => {
    const errors = {};

    if (!patientInfo.patientName) {
      errors.patientName = 'Patient name is required';
    }

    if (!patientInfo.patientNumber) {
      errors.patientNumber = 'Patient number is required';
    } else if (!/^[0-9]+$/.test(patientInfo.patientNumber)) {
      errors.patientNumber = 'Please enter a valid number';
    }

    if (!patientInfo.officeId) {
      errors.officeId = 'Please select an office';
    }

    setPatientInfoErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit patient info and create GT patient
  const handleCreatePatient = () => {
    if (!validatePatientInfo()) {
      return;
    }

    setIsSubmitting(true);
    setLoadingMessage('Creating patient...');

    dispatch({
      type: PIT_GT_ACTIONS.CREATE_GT_PATIENT,
      payload: {
        name: patientInfo.patientName,
        number: +patientInfo.patientNumber,
        officeId: patientInfo.officeId,
        onSuccess: (data) => {
          setIsSubmitting(false);
          setLoadingMessage('');

          // If the API response returns a patient ID, add it to the patientInfo
          if (data && data.id) {
            setPatientInfo((prev) => ({
              ...prev,
              patientId: data.id,
            }));
            showNotificationMessage('Patient created successfully');
          }
          // Move to next card after patient creation
          sliderRef.current.slickNext();
        },
        onFailure: () => {
          setIsSubmitting(false);
          setLoadingMessage('');
          showNotificationMessage('Failed to create patient. Please try again.');
        },
      },
    });
  };

  // Handle patient type change
  const handlePatientTypeChange = (e) => {
    setPatientType(e.target.value);
  };

  // Start session
  const handleStartSession = () => {
    if (!patientType || isSubmitting) return; // Prevent multiple submissions

    setIsSubmitting(true);
    setLoadingMessage('Starting session...');

    dispatch({
      type: PIT_GT_ACTIONS.CREATE_SESSION,
      payload: {
        associateId: userDetails?.id,
        patientType,
        status: 1,
        patientId: patientInfo.patientId,
        onSuccess: (sessionData) => {
          // First set the session data
          const sessionInfo = sessionData.data?.session || sessionData;
          setCurrentSession(sessionInfo);

          // Then check for and set the first question
          const firstQuestion = sessionData.data?.firstQuestion || sessionData.firstQuestion;
          if (firstQuestion) {
            setCurrentQuestions([firstQuestion]);
            showNotificationMessage('Session started successfully');

            // Finally, navigate to the next slide and clear submission state
            setTimeout(() => {
              sliderRef.current.slickNext();
              setIsSubmitting(false);
              setLoadingMessage('');
            }, 300);
          } else {
            console.error('No first question found in response:', sessionData);
            setIsSubmitting(false);
            setLoadingMessage('');
            showNotificationMessage('Failed to start session. No questions found.');
          }
        },
        onFailure: (error) => {
          console.error('Failed to create session:', error);
          setIsSubmitting(false);
          setLoadingMessage('');
          showNotificationMessage('Failed to start session. Please try again.');
        },
      },
    });
  };

  // Handle answer change
  const handleAnswerChange = (questionId, value, isMultiSelect = false) => {
    if (isMultiSelect) {
      // For multi-select, maintain an array of selected values
      setAnswers((prev) => {
        const currentValues = prev[questionId] || [];
        if (currentValues.includes(value)) {
          return {
            ...prev,
            [questionId]: currentValues.filter((val) => val !== value),
          };
        }
        return {
          ...prev,
          [questionId]: [...currentValues, value],
        };
      });
    } else {
      // For single select, text, boolean
      setAnswers((prev) => ({
        ...prev,
        [questionId]: value,
      }));
    }
  };

  // Submit answer and get next question
  const handleSubmitAnswer = (questionId) => {
    if (!answers[questionId] && answers[questionId] !== false) return;

    // Prevent multiple submissions
    if (isSubmitting) return;

    setIsSubmitting(true);
    setLoadingMessage('Submitting response...');

    // Determine the correct payload based on question type
    const currentQuestion = currentQuestions.find((q) => q.id === questionId);
    let payload = {
      sessionId: currentSession.uuid || currentSession.id,
      questionId: currentQuestion.uuid || currentQuestion.id,
    };

    // Add either optionId or textResponse based on question type and answer
    if (currentQuestion.type === 'TEXT') {
      // Text response
      payload.textResponse = answers[questionId];
    } else if (currentQuestion.type === 'SINGLE_SELECT') {
      // Find the selected option to get its ID
      const selectedOption = currentQuestion.options.find(
        (opt) => opt.value === answers[questionId]
      );
      if (selectedOption) {
        payload.optionId = selectedOption.uuid || selectedOption.id;
      }
    } else if (currentQuestion.type === 'BOOLEAN') {
      // Boolean is typically handled as a special case of single select
      const boolValue = answers[questionId] ? 'true' : 'false';
      const selectedOption = currentQuestion.options.find((opt) => opt.value === boolValue);
      if (selectedOption) {
        payload.optionId = selectedOption.uuid || selectedOption.id;
      } else {
        // If no direct option mapping, send as text
        payload.textResponse = String(answers[questionId]);
      }
    } else if (currentQuestion.type === 'MULTI_SELECT') {
      // For multi-select, you might need to adjust based on your API
      if (Array.isArray(answers[questionId]) && answers[questionId].length > 0) {
        const firstSelectedValue = answers[questionId][0];
        const selectedOption = currentQuestion.options.find(
          (opt) => opt.value === firstSelectedValue
        );
        if (selectedOption) {
          payload.optionId = selectedOption.uuid || selectedOption.id;
        }
      }
    }

    dispatch({
      type: PIT_GT_ACTIONS.SUBMIT_RESPONSE,
      payload: {
        ...payload,
        onSuccess: (responseData) => {
          // Check for the nested data structure
          const responseNestedData = responseData?.data?.data;

          // If there's a next question in the response
          if (responseNestedData && responseNestedData.nextQuestion) {
            // First update the questions array
            setCurrentQuestions((prev) => [...prev, responseNestedData.nextQuestion]);
            showNotificationMessage('Response submitted successfully');

            // Then navigate to next slide with a small delay to ensure state is updated
            setTimeout(() => {
              sliderRef.current.slickNext();
              setIsSubmitting(false);
              setLoadingMessage('');
            }, 300);
          } else if (responseNestedData && responseNestedData.isLastQuestion) {
            // This was the final question, complete session
            setIsSubmitting(false);
            setLoadingMessage('');
            showNotificationMessage('Final response submitted');
            handleCompleteSession();
          } else {
            console.error('No next question found in response:', responseData);
            setIsSubmitting(false);
            setLoadingMessage('');
            showNotificationMessage('Error processing response. Please try again.');
          }
        },
        onFailure: () => {
          setIsSubmitting(false);
          setLoadingMessage('');
          showNotificationMessage('Failed to submit response. Please try again.');
        },
      },
    });
  };

  // Complete session
  const handleCompleteSession = () => {
    setLoadingMessage('Completing session...');

    dispatch({
      type: PIT_GT_ACTIONS.COMPLETE_SESSION,
      payload: {
        sessionId: currentSession.id,
        onSuccess: () => {
          // Show completion card without resetting to Patient Information
          setShowCompletionCard(true);
          setLoadingMessage('');
          showNotificationMessage('Session completed successfully');

          // Add the completion card to the end and navigate to it
          setTimeout(() => {
            // Don't reset - just add completion card and navigate to it
            if (sliderRef.current) {
              sliderRef.current.slickNext();
            }
          }, 300);
        },
        onFailure: () => {
          setLoadingMessage('');
          showNotificationMessage('Failed to complete session. Please try again.');
        },
      },
    });
  };

  // Open abort dialog
  const openAbortDialog = () => {
    setAbortDialogOpen(true);
    setAbortReason('');
    setAbortReasonError('');
  };

  // Close abort dialog
  const closeAbortDialog = () => {
    setAbortDialogOpen(false);
  };

  // Validate abort reason
  const validateAbortReason = () => {
    if (!abortReason.trim()) {
      setAbortReasonError('Please provide a reason for aborting the session');
      return false;
    }
    setAbortReasonError('');
    return true;
  };

  // Abort session
  const handleAbortSession = () => {
    if (!validateAbortReason()) {
      return;
    }

    closeAbortDialog();

    if (!currentSession) return;

    setLoadingMessage('Aborting session...');

    dispatch({
      type: PIT_GT_ACTIONS.ABORT_SESSION,
      payload: {
        sessionId: currentSession.id,
        reason: abortReason, // Include the abort reason in the payload
        onSuccess: () => {
          // Show completion card instead of resetting to beginning
          setShowCompletionCard(true);
          setLoadingMessage('');
          showNotificationMessage('Session aborted successfully');

          // Navigate to completion card
          setTimeout(() => {
            if (sliderRef.current) {
              // Calculate the total number of cards (including completion)
              const totalSteps = 2 + currentQuestions.length + 1; // Patient Info + Patient Type + Questions + Completion
              sliderRef.current.slickGoTo(totalSteps - 1); // Go to completion card
            }
          }, 300);
        },
        onFailure: () => {
          setLoadingMessage('');
          showNotificationMessage('Failed to abort session. Please try again.');
        },
      },
    });
  };

  // Reset the flow to start over and properly navigate to patient info screen
  const resetFlow = () => {
    // Display loading message while resetting
    setLoadingMessage('Starting new session...');

    // Clear all current session data
    setPatientInfo({
      patientName: '',
      patientNumber: '',
      officeId: '',
      patientId: '',
    });
    setPatientInfoErrors({});
    setPatientType('');
    setCurrentSession(null);
    setCurrentQuestions([]);
    setAnswers({});
    setShowCompletionCard(false);

    // Go directly to the first slide (Patient Information) with a slight delay
    // to ensure state is properly reset first
    setTimeout(() => {
      if (sliderRef.current) {
        // Reset active step and go to Patient Information screen
        setActiveStep(0);
        sliderRef.current.slickGoTo(0);
        showNotificationMessage('Starting new patient session');
        setLoadingMessage('');
      }
    }, 300);
  };

  // Generate cards for current questions
  const generateQuestionCards = () =>
    currentQuestions.map((question, index) => (
      <QuestionCard
        key={question.id}
        question={question}
        answer={answers[question.id]}
        onChange={handleAnswerChange}
        onSubmit={handleSubmitAnswer}
        onBack={() => sliderRef.current.slickPrev()}
        onAbort={openAbortDialog} // Updated to open the abort dialog
        isSubmitting={isSubmitting}
        questionNumber={index + 1}
      />
    ));

  // Effect to monitor session creation and first question loading
  useEffect(() => {
    if (currentSession && currentQuestions.length > 0 && activeStep === 1) {
      // We have a session and questions, but we're still on the second card
      // This means we need to move to the next card
      sliderRef.current.slickNext();
    }
  }, [currentSession, currentQuestions, activeStep]);

  // Handle next button click based on current step
  const handleNextClick = () => {
    // Different action based on which step we're on
    if (activeStep === 0) {
      handleCreatePatient();
    } else if (activeStep === 1) {
      handleStartSession();
    } else if (activeStep >= 2) {
      const questionIndex = activeStep - 2;
      if (questionIndex >= 0 && questionIndex < currentQuestions.length) {
        handleSubmitAnswer(currentQuestions[questionIndex].id);
      }
    }
  };

  // Determine if next button should be disabled
  const isNextButtonDisabled = () => {
    if (isSubmitting) return true;

    if (activeStep === 0) {
      // Check if patient info form is valid
      return !patientInfo.patientName || !patientInfo.patientNumber || !patientInfo.officeId;
    } else if (activeStep === 1) {
      // Check if patient type is selected
      return !patientType;
    } else if (activeStep >= 2) {
      // Check if question has an answer
      const questionIndex = activeStep - 2;
      if (questionIndex >= 0 && questionIndex < currentQuestions.length) {
        const questionId = currentQuestions[questionIndex].id;
        return !answers[questionId] && answers[questionId] !== false;
      }
    }

    return false;
  };

  return (
    <PageContainer>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <PageTitle variant="h4">Guided Tool Call Flow</PageTitle>

        {error && (
          <Fade in={!!error}>
            <StyledAlert severity="error" variant="filled">
              {error}
            </StyledAlert>
          </Fade>
        )}

        {/* Stepper integrated directly without a separate container */}
        <Zoom in timeout={500}>
          <StyledStepper activeStep={activeStep} alternativeLabel>
            {getSteps().map((label, index) => (
              <StyledStep key={label}>
                <StepLabel>{label}</StepLabel>
              </StyledStep>
            ))}
          </StyledStepper>
        </Zoom>

        <SliderContainer>
          {/* Previous button */}
          {activeStep > 0 && !showCompletionCard && (
            <Fade in={activeStep > 0}>
              <NavigationButton
                variant="contained"
                direction="prev"
                onClick={() => sliderRef.current.slickPrev()}
                disabled={isSubmitting}
                startIcon={<NavigateBeforeIcon />}
              >
                Previous
              </NavigationButton>
            </Fade>
          )}

          {/* Next button */}
          {activeStep < currentQuestions.length + 2 && !showCompletionCard && (
            <Fade in={activeStep < currentQuestions.length + 2}>
              <NavigationButton
                variant="contained"
                direction="next"
                onClick={handleNextClick}
                disabled={isNextButtonDisabled()}
                endIcon={
                  isSubmitting ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <NavigateNextIcon />
                  )
                }
              >
                {isSubmitting ? 'Processing...' : 'Next'}
              </NavigationButton>
            </Fade>
          )}

          {/* Home button on completion screen */}
          {showCompletionCard && (
            <Fade in={showCompletionCard}>
              <NavigationButton
                variant="contained"
                direction="prev"
                onClick={resetFlow}
                startIcon={<HomeIcon />}
                sx={{
                  left: 'auto',
                  right: -90,
                  backgroundColor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                }}
              >
                New Patient
              </NavigationButton>
            </Fade>
          )}

          <Slider ref={sliderRef} {...sliderSettings}>
            {/* First Card - Patient Information */}
            <PatientInfoCard
              patientInfo={patientInfo}
              onChange={handlePatientInfoChange}
              onSubmit={handleCreatePatient}
              offices={officeData || []}
              isSubmitting={isSubmitting}
              errors={patientInfoErrors}
            />

            {/* Second Card - Patient Type Selection */}
            <PatientTypeCard
              patientType={patientType}
              onChange={handlePatientTypeChange}
              onSubmit={handleStartSession}
              onBack={() => sliderRef.current.slickPrev()}
              isSubmitting={isSubmitting}
            />

            {/* Dynamic Question Cards */}
            {generateQuestionCards()}

            {/* Final Card - Session Complete */}
            {showCompletionCard && (
              <SessionCompleteCard
                sessionData={currentSession}
                onStartNew={resetFlow}
                abortReason={abortReason} // Pass the abort reason if session was aborted
              />
            )}
          </Slider>
        </SliderContainer>
      </Box>

      {/* Loading Backdrop */}
      <LoadingBackdrop open={!!loadingMessage}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            p: 3,
            borderRadius: 2,
            backgroundColor: 'background.paper',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          }}
        >
          <CircularProgress color="primary" size={60} thickness={4} />
          <Typography variant="h6" sx={{ mt: 2, fontWeight: 500 }}>
            {loadingMessage}
          </Typography>
        </Box>
      </LoadingBackdrop>

      {/* Abort Session Dialog */}
      <StyledDialog open={abortDialogOpen} onClose={closeAbortDialog} maxWidth="sm" fullWidth>
        <StyledDialogTitle>Abort Session</StyledDialogTitle>
        <DialogContent sx={{ py: 3, px: 3 }}>
          <Typography variant="body1" paragraph>
            You are about to abort this session. All current progress will be lost. Please provide a
            reason for aborting:
          </Typography>
          <StyledTextField
            fullWidth
            multiline
            rows={4}
            label="Reason for aborting the session"
            variant="outlined"
            value={abortReason}
            onChange={(e) => setAbortReason(e.target.value)}
            error={!!abortReasonError}
            helperText={abortReasonError}
            placeholder="Please describe why you are aborting this session..."
            autoFocus
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            variant="outlined"
            onClick={closeAbortDialog}
            sx={{
              borderRadius: 2,
              px: 3,
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleAbortSession}
            startIcon={<CallEndIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              boxShadow: '0 4px 8px rgba(211, 47, 47, 0.3)',
              '&:hover': {
                boxShadow: '0 6px 12px rgba(211, 47, 47, 0.4)',
              },
            }}
          >
            Abort Session
          </Button>
        </DialogActions>
      </StyledDialog>

      {/* Notifications */}
      <Snackbar
        open={showNotification}
        autoHideDuration={4000}
        onClose={() => setShowNotification(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity="success"
          variant="filled"
          icon={<CheckCircleOutlineIcon fontSize="inherit" />}
          sx={{
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
            borderRadius: 2,
          }}
        >
          {notificationMessage}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default GTCallFlowView;
