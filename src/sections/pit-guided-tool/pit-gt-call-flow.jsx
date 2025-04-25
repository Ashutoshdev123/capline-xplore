/* eslint-disable no-shadow */
/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useDispatch, useSelector } from 'react-redux';
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useRef, useState, useEffect } from 'react';

import { Box, Alert, Button, Typography } from '@mui/material';

import './components/style.css'; // Import custom slider styles
import { PATIENT_ACTIONS } from 'src/redux/patient/action';
import { PIT_GT_ACTIONS } from 'src/redux/pit-guided-tool/action';

import QuestionCard from './components/question-card';
import PatientInfoCard from './components/patient-info-card';
import PatientTypeCard from './components/patient-type-card';
import SessionCompleteCard from './components/session-completed-card';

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

  // Slider settings
  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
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
  };

  // Load initial data - offices
  useEffect(() => {
    loadOffices();
  }, []);

  const loadOffices = () => {
    dispatch({
      type: PATIENT_ACTIONS.GET_OFFICES,
      payload: {
        queryParams: {},
      },
    });
  };

  // Add debugging for offices
  useEffect(() => {
    console.log('###Current offices:', officeData);
  }, [officeData]);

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
    dispatch({
      type: PIT_GT_ACTIONS.CREATE_GT_PATIENT,
      payload: {
        name: patientInfo.patientName,
        number: +patientInfo.patientNumber,
        officeId: patientInfo.officeId,
        onSuccess: (data) => {
          setIsSubmitting(false);
          // If the API response returns a patient ID, add it to the patientInfo
          if (data && data.id) {
            setPatientInfo((prev) => ({
              ...prev,
              patientId: data.id,
            }));
          }
          // Move to next card after patient creation
          sliderRef.current.slickNext();
        },
        onFailure: () => {
          setIsSubmitting(false);
        },
      },
    });
  };

  // Handle patient type change
  const handlePatientTypeChange = (e) => {
    setPatientType(e.target.value);
  };
  // Start session
  // Start session
  const handleStartSession = () => {
    if (!patientType || isSubmitting) return; // Prevent multiple submissions

    setIsSubmitting(true);
    console.log('Starting session...');

    dispatch({
      type: PIT_GT_ACTIONS.CREATE_SESSION,
      payload: {
        associateId: userDetails?.id,
        patientType,
        status: 1,
        patientId: patientInfo.patientId,
        onSuccess: (sessionData) => {
          console.log('Session created successfully:', sessionData);

          // First set the session data
          const sessionInfo = sessionData.data?.session || sessionData;
          setCurrentSession(sessionInfo);

          // Then check for and set the first question
          const firstQuestion = sessionData.data?.firstQuestion || sessionData.firstQuestion;
          if (firstQuestion) {
            console.log('First question found:', firstQuestion);
            setCurrentQuestions([firstQuestion]);

            // Finally, navigate to the next slide and clear submission state
            setTimeout(() => {
              sliderRef.current.slickNext();
              setIsSubmitting(false);
            }, 100);
          } else {
            console.error('No first question found in response:', sessionData);
            setIsSubmitting(false);
          }
        },
        onFailure: (error) => {
          console.error('Failed to create session:', error);
          setIsSubmitting(false);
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
  // Submit answer and get next question
  // Submit answer and get next question
  const handleSubmitAnswer = (questionId) => {
    if (!answers[questionId] && answers[questionId] !== false) return;

    // Prevent multiple submissions
    if (isSubmitting) return;

    setIsSubmitting(true);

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

    console.log('###Submitting answer payload:', payload);

    dispatch({
      type: PIT_GT_ACTIONS.SUBMIT_RESPONSE,
      payload: {
        ...payload,
        onSuccess: (responseData) => {
          console.log('###Response data received:', responseData);

          // Check for the nested data structure
          const responseNestedData = responseData?.data?.data;

          // If there's a next question in the response
          if (responseNestedData && responseNestedData.nextQuestion) {
            console.log('###Next question found:', responseNestedData.nextQuestion);

            // First update the questions array
            setCurrentQuestions((prev) => [...prev, responseNestedData.nextQuestion]);

            // Then navigate to next slide with a small delay to ensure state is updated
            setTimeout(() => {
              sliderRef.current.slickNext();
              setIsSubmitting(false);
            }, 100);
          } else if (responseNestedData && responseNestedData.isLastQuestion) {
            // This was the final question, complete session
            setIsSubmitting(false);
            handleCompleteSession();
          } else {
            console.error('###No next question found in response:', responseData);
            setIsSubmitting(false);
          }
        },
        onFailure: () => {
          setIsSubmitting(false);
        },
      },
    });
  };

  // Complete session
  const handleCompleteSession = () => {
    dispatch({
      type: PIT_GT_ACTIONS.COMPLETE_SESSION,
      payload: {
        sessionId: currentSession.id,
        onSuccess: () => {
          setShowCompletionCard(true);
          // Add the completion card to the end and navigate to it
          setTimeout(() => {
            sliderRef.current.slickNext();
          }, 300);
        },
      },
    });
  };

  // Abort session
  const handleAbortSession = () => {
    if (!currentSession) return;

    dispatch({
      type: PIT_GT_ACTIONS.ABORT_SESSION,
      payload: {
        sessionId: currentSession.id,
        onSuccess: () => {
          resetFlow();
        },
      },
    });
  };

  // Reset the flow to start over
  const resetFlow = () => {
    setActiveStep(0);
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
    setTimeout(() => {
      if (sliderRef.current) {
        sliderRef.current.slickGoTo(0);
      }
    }, 50);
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
        onAbort={handleAbortSession}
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

  return (
    <Box sx={{ width: '100%', p: 3, bgcolor: '#F8F9FA' }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 500 }}>
        Guided Tool Call Flow
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ position: 'relative', mx: 'auto', mt: 4, maxWidth: 900 }}>
        {/* Previous/Next buttons outside carousel */}
        {activeStep > 0 && (
          <Button
            variant="contained"
            onClick={() => sliderRef.current.slickPrev()}
            sx={{
              position: 'absolute',
              left: -100,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 1,
              bgcolor: 'primary',
            }}
          >
            Previous
          </Button>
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
            <SessionCompleteCard sessionData={currentSession} onStartNew={resetFlow} />
          )}
        </Slider>

        {/* Next button outside carousel for custom control */}
        {/* Next button outside carousel for custom control */}
        {/* Next button outside carousel for custom control */}
        {activeStep < currentQuestions.length + 2 && !showCompletionCard && (
          <Button
            variant="contained"
            onClick={() => {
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
            }}
            disabled={
              isSubmitting ||
              (activeStep === 1 && !patientType) ||
              (activeStep >= 2 &&
                currentQuestions[activeStep - 2] &&
                !answers[currentQuestions[activeStep - 2].id] &&
                answers[currentQuestions[activeStep - 2].id] !== false)
            }
            sx={{
              position: 'absolute',
              right: -100,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 1,
              bgcolor: 'primary.main',
              size: 'large',
            }}
          >
            {isSubmitting ? 'Processing...' : 'Next'}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default GTCallFlowView;
