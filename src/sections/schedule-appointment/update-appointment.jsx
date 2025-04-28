/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-boolean-value */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/no-this-in-sfc */
/* eslint-disable func-names */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { isNaN } from 'lodash';
import { format } from 'date-fns';
import { useFormik } from 'formik';
import enUS from 'date-fns/locale/en-US';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  Box,
  Grid,
  Dialog,
  Button,
  Select,
  Divider,
  MenuItem,
  TextField,
  Accordion,
  InputLabel,
  Typography,
  DialogTitle,
  FormControl,
  DialogContent,
  CircularProgress,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';

import { SCHEDULE_APPOINTMENT_ACTIONS } from 'src/redux/schedule-appointment/action';

const AppointmentDetailModal = ({ open, onClose, appointmentData, refetch }) => {
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState('appointmentDetails');
  const [firstFollowUpSubmitted, setFirstFollowUpSubmitted] = useState(false); // Add state to track submission
  const dispatch = useDispatch();

  // Get user details and team data from reducers
  const { userDetails } = useSelector((reducers) => reducers.authReducer);
  const { ivTeamDetails, pitTeamDetails, auditTeamDetails } = useSelector(
    (state) => state.scheduleAppointmentReducer
  );

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';

    try {
      // Handle both ISO strings and Date objects
      const date = typeof dateString === 'string' ? new Date(dateString) : dateString;

      // Check if date is valid
      if (isNaN(date.getTime())) return '';

      // Format as YYYY-MM-DDThh:mm
      return date.toISOString().slice(0, 16);
    } catch (error) {
      console.error('Error formatting date:', error);
      return '';
    }
  };

  // Fetch team details when appointment data changes or modal opens
  useEffect(() => {
    // Reset state when the modal opens or appointment changes
    if (open && appointmentData) {
      // Reset expanded section
      setExpanded('appointmentDetails');

      // Reset all form states
      ivTeamFormik.resetForm();
      pitTeamFormik.resetForm();
      auditTeamFormik.resetForm();

      // Reset loading state
      setLoading(false);

      // Reset first follow-up submission state
      setFirstFollowUpSubmitted(false);

      // Fetch data for the current appointment
      if (appointmentData.esAppointmentId) {
        // Fetch IV Team details
        dispatch({
          type: SCHEDULE_APPOINTMENT_ACTIONS.GET_IV_TEAM_DETAILS,
          payload: {
            queryParams: { esAppointmentId: appointmentData.esAppointmentId },
          },
        });

        // Fetch PIT Team details
        dispatch({
          type: SCHEDULE_APPOINTMENT_ACTIONS.GET_PIT_TEAM_DETAILS,
          payload: {
            queryParams: { esAppointmentId: appointmentData.esAppointmentId },
          },
        });

        // Fetch Audit Team details
        dispatch({
          type: SCHEDULE_APPOINTMENT_ACTIONS.GET_AUDIT_TEAM_DETAILS,
          payload: {
            queryParams: { esAppointmentId: appointmentData.esAppointmentId },
          },
        });
      }
    }
  }, [open, appointmentData, dispatch]);

  // Update forms with fetched data when available
  useEffect(() => {
    if (ivTeamDetails?.id) {
      ivTeamFormik.setValues({
        patientFoundOnPortal: ivTeamDetails.patientFoundOnPortal ? 'YES' : 'NO',
        statusOfCoverage: ivTeamDetails.statusOfCoverage || '',
        planType: ivTeamDetails.planType || '',
        remarksByIVTeam: ivTeamDetails.remarksByIVTeam || '',
        callBackRequired: ivTeamDetails.callBackRequired ? 'YES' : 'NO',
        esUpdateRequiredByPIT: ivTeamDetails.esUpdateRequiredByPIT ? 'YES' : 'NO',
      });
    }
  }, [ivTeamDetails]);

  useEffect(() => {
    if (pitTeamDetails?.id) {
      // If we have existing data, use it but override agent names with current user
      pitTeamFormik.setValues({
        ...pitTeamFormik.values,
        followUpRemarksByPIT: pitTeamDetails.followUpRemarksByPIT || '',
        notesToBeEnteredInES: pitTeamDetails.notesToBeEnteredInES || '',
        textMessage: pitTeamDetails.textMessage || '',
        // Format dates consistently
        dateOfCallMade:
          formatDateForInput(pitTeamDetails.dateOfCallMade) || formatDateForInput(new Date()),
        // Always use current user name for agent fields
        agentNameForCall: userDetails?.name || userDetails?.email || '',
        followUpText: pitTeamDetails.followUpText || '',
        // Format dates consistently
        dateOfFollowUpTextSent:
          formatDateForInput(pitTeamDetails.dateOfFollowUpTextSent) ||
          formatDateForInput(new Date()),
        // Always use current user name for agent fields
        agentNameForFollowUp: userDetails?.name || userDetails?.email || '',
        // Always use current user name for agent fields
        schedulingAgentName: userDetails?.name || userDetails?.email || '',
        // Format dates consistently
        dateWorked: formatDateForInput(pitTeamDetails.dateWorked) || formatDateForInput(new Date()),
        firstEsUpdateRequiredByPit:
          pitTeamDetails.firstEsUpdateRequiredByPit === true ? 'YES' : 'NO',
        secondEsUpdateRequiredByPit:
          pitTeamDetails.secondEsUpdateRequiredByPit === true ? 'YES' : 'NO',
        _esUpdateRequiredByPIT: ivTeamFormik.values.esUpdateRequiredByPIT || '',
      });

      // Set firstFollowUpSubmitted to true if we have existing PIT team data with textMessage
      if (pitTeamDetails.textMessage === 'SENT') {
        setFirstFollowUpSubmitted(true);
      }
    } else {
      // For new entries, set default values
      const currentDateFormatted = formatDateForInput(new Date());

      pitTeamFormik.setValues({
        ...pitTeamFormik.values,
        // Preset dates with current date time
        dateOfCallMade: currentDateFormatted,
        dateOfFollowUpTextSent: currentDateFormatted,
        dateWorked: currentDateFormatted,
        // Preset agent names with current user
        agentNameForCall: userDetails?.name || userDetails?.email || '',
        agentNameForFollowUp: userDetails?.name || userDetails?.email || '',
        schedulingAgentName: userDetails?.name || userDetails?.email || '',
        firstEsUpdateRequiredByPit: 'NO',
        secondEsUpdateRequiredByPit: 'NO',
      });
    }
  }, [pitTeamDetails, userDetails]);

  useEffect(() => {
    if (auditTeamDetails?.id) {
      auditTeamFormik.setValues({
        remarks: auditTeamDetails.remarks || '',
      });
    }
  }, [auditTeamDetails]);

  // First, enhance the IV Team submission handler
  const handleIVTeamSubmit = async (values) => {
    if (loading) return; // Prevent multiple submissions

    try {
      setLoading(true);

      // Convert string values to boolean where needed
      const payload = {
        id: ivTeamDetails?.id, // Include ID if available for updates
        esAppointmentId: appointmentData?.esAppointmentId,
        patientFoundOnPortal: values.patientFoundOnPortal === 'YES',
        statusOfCoverage: values.statusOfCoverage,
        planType: values.planType,
        remarksByIVTeam: values.remarksByIVTeam,
        callBackRequired: values.callBackRequired === 'YES',
        esUpdateRequiredByPIT: values.esUpdateRequiredByPIT === 'YES',
        completedDate: new Date(), // Current date
        completedBy: userDetails?.name || userDetails?.email || '',
        adminDetailsId: userDetails?.id,
        // Add callbacks for success/failure handling
        onSuccess: (response) => {
          setLoading(false);
          setExpanded(false);

          // Update local state immediately
          const updatedIvDetails = {
            ...ivTeamDetails,
            id: response?.id || ivTeamDetails?.id,
            patientFoundOnPortal: values.patientFoundOnPortal === 'YES',
            statusOfCoverage: values.statusOfCoverage,
            planType: values.planType,
            remarksByIVTeam: values.remarksByIVTeam,
            callBackRequired: values.callBackRequired === 'YES',
            esUpdateRequiredByPIT: values.esUpdateRequiredByPIT === 'YES',
          };

          // Update both appointments and appointmentsByOffice arrays
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { ivDetails: updatedIvDetails },
            },
          });

          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_BY_OFFICE_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { ivDetails: updatedIvDetails },
            },
          });

          // Refetch data to ensure we have the latest
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.GET_IV_TEAM_DETAILS,
            payload: {
              queryParams: { esAppointmentId: appointmentData.esAppointmentId },
            },
          });
        },
        onFailure: () => {
          setLoading(false);
        },
      };

      await dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_IV_TEAM_SECTION,
        payload,
      });

      // Note: We don't set loading to false here because it will be handled by the callbacks
    } catch (error) {
      console.error('IV Team submission error:', error);
      setLoading(false);
    }
  };

  // Example for First Follow-up Section - Modified to set firstFollowUpSubmitted
  const handleSubmitFirstFollowUp = async () => {
    if (loading) return; // Prevent multiple submissions

    try {
      // Touch fields to trigger validation
      pitTeamFormik.setTouched({
        followUpRemarksByPIT: true,
        notesToBeEnteredInES: true,
        textMessage: true,
        dateOfCallMade: true,
        agentNameForCall: true,
      });

      // Check for validation errors in this section
      const errors = await pitTeamFormik.validateForm();
      const firstSectionFields = [
        'followUpRemarksByPIT',
        'notesToBeEnteredInES',
        'textMessage',
        'dateOfCallMade',
        'agentNameForCall',
      ];

      const hasErrors = firstSectionFields.some((field) => errors[field]);

      if (hasErrors) {
        console.error('Validation errors in the first follow-up section:', errors);
        return;
      }

      setLoading(true);

      // Create payload with first section data only
      const payload = {
        id: pitTeamDetails?.id,
        esAppointmentId: appointmentData?.esAppointmentId,
        followUpRemarksByPIT: pitTeamFormik.values.followUpRemarksByPIT,
        notesToBeEnteredInES: pitTeamFormik.values.notesToBeEnteredInES,
        textMessage: pitTeamFormik.values.textMessage,
        dateOfCallMade: new Date(pitTeamFormik.values.dateOfCallMade),
        agentNameForCall: pitTeamFormik.values.agentNameForCall,
        firstEsUpdateRequiredByPit: pitTeamFormik.values.firstEsUpdateRequiredByPit === 'YES',
        // Include these values from the existing record if they exist
        followUpText: pitTeamDetails?.followUpText || pitTeamFormik.values.followUpText,
        dateOfFollowUpTextSent: pitTeamDetails?.dateOfFollowUpTextSent
          ? new Date(pitTeamDetails.dateOfFollowUpTextSent)
          : pitTeamFormik.values.dateOfFollowUpTextSent
            ? new Date(pitTeamFormik.values.dateOfFollowUpTextSent)
            : new Date(),
        agentNameForFollowUp:
          pitTeamDetails?.agentNameForFollowUp || pitTeamFormik.values.agentNameForFollowUp,
        secondEsUpdateRequiredByPit:
          pitTeamDetails?.secondEsUpdateRequiredByPit ||
          pitTeamFormik.values.secondEsUpdateRequiredByPit === 'YES',
        schedulingAgentName:
          pitTeamDetails?.schedulingAgentName || pitTeamFormik.values.schedulingAgentName,
        dateWorked: pitTeamDetails?.dateWorked
          ? new Date(pitTeamDetails.dateWorked)
          : pitTeamFormik.values.dateWorked
            ? new Date(pitTeamFormik.values.dateWorked)
            : new Date(),
        completedDate: new Date(),
        completedBy: userDetails?.name || userDetails?.email || '',
        // Add callbacks
        onSuccess: (response) => {
          setLoading(false);

          // Set the submitted state to true after successful submission
          setFirstFollowUpSubmitted(true);

          // Update local state immediately
          const updatedPitDetails = {
            ...pitTeamDetails,
            id: response?.id || pitTeamDetails?.id,
            followUpRemarksByPIT: pitTeamFormik.values.followUpRemarksByPIT,
            notesToBeEnteredInES: pitTeamFormik.values.notesToBeEnteredInES,
            textMessage: pitTeamFormik.values.textMessage,
            dateOfCallMade: pitTeamFormik.values.dateOfCallMade,
            agentNameForCall: pitTeamFormik.values.agentNameForCall,
            firstEsUpdateRequiredByPit: pitTeamFormik.values.firstEsUpdateRequiredByPit === 'YES',
            // Include existing values for other fields
            followUpText: pitTeamDetails?.followUpText || pitTeamFormik.values.followUpText,
            dateOfFollowUpTextSent:
              pitTeamDetails?.dateOfFollowUpTextSent || pitTeamFormik.values.dateOfFollowUpTextSent,
            agentNameForFollowUp:
              pitTeamDetails?.agentNameForFollowUp || pitTeamFormik.values.agentNameForFollowUp,
          };

          // Update both appointments and appointmentsByOffice arrays
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { pitDetails: updatedPitDetails },
            },
          });

          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_BY_OFFICE_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { pitDetails: updatedPitDetails },
            },
          });

          // Refetch data to ensure we have the latest
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.GET_PIT_TEAM_DETAILS,
            payload: {
              queryParams: { esAppointmentId: appointmentData.esAppointmentId },
            },
          });
        },
        onFailure: () => {
          setLoading(false);
        },
      };

      await dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_PIT_TEAM_SECTION,
        payload,
      });

      // Note: setLoading(false) is now handled by callbacks
    } catch (error) {
      console.error('PIT First Follow-up submission error:', error);
      setLoading(false);
    }
  };

  // Handler for Second Follow-up Section
  const handleSubmitSecondFollowUp = async () => {
    try {
      // Only validate and submit if text message is "SENT" and first follow-up is submitted
      if (pitTeamFormik.values.textMessage !== 'SENT' || !firstFollowUpSubmitted) {
        return;
      }

      // Touch fields to trigger validation
      pitTeamFormik.setTouched({
        followUpText: true,
        dateOfFollowUpTextSent: true,
        agentNameForFollowUp: true,
      });

      // Check for validation errors in this section
      const errors = await pitTeamFormik.validateForm();
      const secondSectionFields = [
        'followUpText',
        'dateOfFollowUpTextSent',
        'agentNameForFollowUp',
      ];

      const hasErrors = secondSectionFields.some((field) => errors[field]);

      if (hasErrors) {
        console.error('Validation errors in the second follow-up section:', errors);
        return;
      }

      setLoading(true);

      // Create payload with second section data
      const payload = {
        id: pitTeamDetails?.id,
        esAppointmentId: appointmentData?.esAppointmentId,
        // Include first section data from existing record or current values
        followUpRemarksByPIT:
          pitTeamDetails?.followUpRemarksByPIT || pitTeamFormik.values.followUpRemarksByPIT,
        notesToBeEnteredInES:
          pitTeamDetails?.notesToBeEnteredInES || pitTeamFormik.values.notesToBeEnteredInES,
        textMessage: pitTeamDetails?.textMessage || pitTeamFormik.values.textMessage,
        dateOfCallMade: pitTeamDetails?.dateOfCallMade || pitTeamFormik.values.dateOfCallMade,
        agentNameForCall: pitTeamDetails?.agentNameForCall || pitTeamFormik.values.agentNameForCall,
        firstEsUpdateRequiredByPit:
          pitTeamDetails?.firstEsUpdateRequiredByPit ||
          pitTeamFormik.values.firstEsUpdateRequiredByPit === 'YES',
        // Second section data
        followUpText: pitTeamFormik.values.followUpText,
        dateOfFollowUpTextSent: pitTeamFormik.values.dateOfFollowUpTextSent,
        agentNameForFollowUp: pitTeamFormik.values.agentNameForFollowUp,
        secondEsUpdateRequiredByPit: pitTeamFormik.values.secondEsUpdateRequiredByPit === 'YES',
        // Include scheduling data from existing record or current values
        schedulingAgentName:
          pitTeamDetails?.schedulingAgentName || pitTeamFormik.values.schedulingAgentName,
        dateWorked: pitTeamDetails?.dateWorked || pitTeamFormik.values.dateWorked,
        completedDate: new Date(),
        completedBy: userDetails?.name || userDetails?.email || '',
        onSuccess: (response) => {
          setLoading(false);

          // Update local state immediately
          const updatedPitDetails = {
            ...pitTeamDetails,
            id: response?.id || pitTeamDetails?.id,
            // Include first section data
            followUpRemarksByPIT:
              pitTeamDetails?.followUpRemarksByPIT || pitTeamFormik.values.followUpRemarksByPIT,
            notesToBeEnteredInES:
              pitTeamDetails?.notesToBeEnteredInES || pitTeamFormik.values.notesToBeEnteredInES,
            textMessage: pitTeamDetails?.textMessage || pitTeamFormik.values.textMessage,
            dateOfCallMade: pitTeamDetails?.dateOfCallMade || pitTeamFormik.values.dateOfCallMade,
            agentNameForCall:
              pitTeamDetails?.agentNameForCall || pitTeamFormik.values.agentNameForCall,
            firstEsUpdateRequiredByPit:
              pitTeamDetails?.firstEsUpdateRequiredByPit ||
              pitTeamFormik.values.firstEsUpdateRequiredByPit === 'YES',
            // Second section data
            followUpText: pitTeamFormik.values.followUpText,
            dateOfFollowUpTextSent: pitTeamFormik.values.dateOfFollowUpTextSent,
            agentNameForFollowUp: pitTeamFormik.values.agentNameForFollowUp,
            secondEsUpdateRequiredByPit: pitTeamFormik.values.secondEsUpdateRequiredByPit === 'YES',
            // Include scheduling data
            schedulingAgentName:
              pitTeamDetails?.schedulingAgentName || pitTeamFormik.values.schedulingAgentName,
            dateWorked: pitTeamDetails?.dateWorked || pitTeamFormik.values.dateWorked,
            completedDate: new Date(),
            completedBy: userDetails?.name || userDetails?.email || '',
          };

          // Update both appointments and appointmentsByOffice arrays
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { pitDetails: updatedPitDetails },
            },
          });

          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_BY_OFFICE_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { pitDetails: updatedPitDetails },
            },
          });

          // Optionally refetch to ensure data consistency
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.GET_PIT_TEAM_DETAILS,
            payload: {
              queryParams: { esAppointmentId: appointmentData.esAppointmentId },
            },
          });
        },
        onFailure: () => {
          setLoading(false);
        },
      };

      await dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_PIT_TEAM_SECTION,
        payload,
      });
    } catch (error) {
      console.error('PIT Second Follow-up submission error:', error);
      setLoading(false);
    }
  };

  // Handler for Scheduling Section
  const handleSubmitScheduling = async () => {
    try {
      // Only validate and submit if any ES Update is required
      if (
        ivTeamFormik.values.esUpdateRequiredByPIT !== 'YES' &&
        pitTeamFormik.values.firstEsUpdateRequiredByPit !== 'YES' &&
        pitTeamFormik.values.secondEsUpdateRequiredByPit !== 'YES'
      ) {
        return;
      }

      // Touch fields to trigger validation
      pitTeamFormik.setTouched({
        schedulingAgentName: true,
        dateWorked: true,
      });

      // Check for validation errors in this section
      const errors = await pitTeamFormik.validateForm();
      const schedulingSectionFields = ['schedulingAgentName', 'dateWorked'];

      const hasErrors = schedulingSectionFields.some((field) => errors[field]);

      if (hasErrors) {
        console.error('Validation errors in the scheduling section:', errors);
        return;
      }

      setLoading(true);

      // Create payload with scheduling section data
      const payload = {
        id: pitTeamDetails?.id,
        esAppointmentId: appointmentData?.esAppointmentId,
        // Include first section data from existing record or current values
        followUpRemarksByPIT:
          pitTeamDetails?.followUpRemarksByPIT || pitTeamFormik.values.followUpRemarksByPIT,
        notesToBeEnteredInES:
          pitTeamDetails?.notesToBeEnteredInES || pitTeamFormik.values.notesToBeEnteredInES,
        textMessage: pitTeamDetails?.textMessage || pitTeamFormik.values.textMessage,
        dateOfCallMade: pitTeamDetails?.dateOfCallMade || pitTeamFormik.values.dateOfCallMade,
        agentNameForCall: pitTeamDetails?.agentNameForCall || pitTeamFormik.values.agentNameForCall,
        firstEsUpdateRequiredByPit:
          pitTeamDetails?.firstEsUpdateRequiredByPit ||
          pitTeamFormik.values.firstEsUpdateRequiredByPit === 'YES',
        // Include second section data from existing record or current values
        followUpText: pitTeamDetails?.followUpText || pitTeamFormik.values.followUpText,
        dateOfFollowUpTextSent:
          pitTeamDetails?.dateOfFollowUpTextSent || pitTeamFormik.values.dateOfFollowUpTextSent,
        agentNameForFollowUp:
          pitTeamDetails?.agentNameForFollowUp || pitTeamFormik.values.agentNameForFollowUp,
        secondEsUpdateRequiredByPit:
          pitTeamDetails?.secondEsUpdateRequiredByPit ||
          pitTeamFormik.values.secondEsUpdateRequiredByPit === 'YES',
        // Scheduling section data
        schedulingAgentName: pitTeamFormik.values.schedulingAgentName,
        dateWorked: pitTeamFormik.values.dateWorked,
        completedDate: new Date(),
        completedBy: userDetails?.name || userDetails?.email || '',
        onSuccess: (response) => {
          setLoading(false);

          // Update local state immediately
          const updatedPitDetails = {
            ...pitTeamDetails,
            id: response?.id || pitTeamDetails?.id,
            // Include first section data
            followUpRemarksByPIT:
              pitTeamDetails?.followUpRemarksByPIT || pitTeamFormik.values.followUpRemarksByPIT,
            notesToBeEnteredInES:
              pitTeamDetails?.notesToBeEnteredInES || pitTeamFormik.values.notesToBeEnteredInES,
            textMessage: pitTeamDetails?.textMessage || pitTeamFormik.values.textMessage,
            dateOfCallMade: pitTeamDetails?.dateOfCallMade || pitTeamFormik.values.dateOfCallMade,
            agentNameForCall:
              pitTeamDetails?.agentNameForCall || pitTeamFormik.values.agentNameForCall,
            firstEsUpdateRequiredByPit:
              pitTeamDetails?.firstEsUpdateRequiredByPit ||
              pitTeamFormik.values.firstEsUpdateRequiredByPit === 'YES',
            // Include second section data
            followUpText: pitTeamDetails?.followUpText || pitTeamFormik.values.followUpText,
            dateOfFollowUpTextSent:
              pitTeamDetails?.dateOfFollowUpTextSent || pitTeamFormik.values.dateOfFollowUpTextSent,
            agentNameForFollowUp:
              pitTeamDetails?.agentNameForFollowUp || pitTeamFormik.values.agentNameForFollowUp,
            secondEsUpdateRequiredByPit:
              pitTeamDetails?.secondEsUpdateRequiredByPit ||
              pitTeamFormik.values.secondEsUpdateRequiredByPit === 'YES',
            // Scheduling section data
            schedulingAgentName: pitTeamFormik.values.schedulingAgentName,
            dateWorked: pitTeamFormik.values.dateWorked,
            completedDate: new Date(),
            completedBy: userDetails?.name || userDetails?.email || '',
          };

          // Update both appointments and appointmentsByOffice arrays
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { pitDetails: updatedPitDetails },
            },
          });

          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_BY_OFFICE_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { pitDetails: updatedPitDetails },
            },
          });

          // Optionally refetch to ensure data consistency
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.GET_PIT_TEAM_DETAILS,
            payload: {
              queryParams: { esAppointmentId: appointmentData.esAppointmentId },
            },
          });
        },
        onFailure: () => {
          setLoading(false);
        },
      };

      await dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_PIT_TEAM_SECTION,
        payload,
      });
    } catch (error) {
      console.error('PIT Scheduling submission error:', error);
      setLoading(false);
    }
  };
  // Handle PIT Team submission
  const handlePITTeamSubmit = async (values) => {
    try {
      setLoading(true);

      // Create payload with proper data transformations
      const payload = {
        id: pitTeamDetails?.id, // Include ID if available for updates
        esAppointmentId: appointmentData?.esAppointmentId,
        followUpRemarksByPIT: values.followUpRemarksByPIT,
        notesToBeEnteredInES: values.notesToBeEnteredInES,
        textMessage: values.textMessage,
        dateOfCallMade: values.dateOfCallMade,
        agentNameForCall: values.agentNameForCall,
        followUpText: values.followUpText,
        dateOfFollowUpTextSent: values.dateOfFollowUpTextSent,
        agentNameForFollowUp: values.agentNameForFollowUp,
        schedulingAgentName: values.schedulingAgentName,
        dateWorked: values.dateWorked,
        completedDate: new Date(), // Current date
        completedBy: userDetails?.name || userDetails?.email || '',
      };

      await dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_PIT_TEAM_SECTION,
        payload,
      });

      setExpanded(false);
    } catch (error) {
      console.error('PIT Team submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Audit Team submission
  const handleAuditTeamSubmit = async (values) => {
    try {
      setLoading(true);

      // Create payload with proper data
      const payload = {
        id: auditTeamDetails?.id, // Include ID if available for updates
        esAppointmentId: appointmentData?.esAppointmentId,
        remarks: values.remarks,
        auditDate: new Date(), // Current date
        auditorName: userDetails?.name || userDetails?.email || '',
        adminDetailsId: userDetails?.id,
        onSuccess: (response) => {
          setLoading(false);
          setExpanded(false);

          // Update local state immediately
          const updatedAuditDetails = {
            ...auditTeamDetails,
            id: response?.id || auditTeamDetails?.id,
            remarks: values.remarks,
            auditDate: new Date(),
            auditorName: userDetails?.name || userDetails?.email || '',
          };

          // Update both appointments and appointmentsByOffice arrays
          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { auditDetails: updatedAuditDetails },
            },
          });

          dispatch({
            type: SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_BY_OFFICE_DETAILS,
            payload: {
              esAppointmentId: appointmentData.esAppointmentId,
              details: { auditDetails: updatedAuditDetails },
            },
          });
        },
        onFailure: () => {
          setLoading(false);
        },
      };

      await dispatch({
        type: SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_AUDIT_TEAM_SECTION,
        payload,
      });
    } catch (error) {
      console.error('Audit Team submission error:', error);
      setLoading(false);
    }
  };

  const fields = [
    { label: 'Patient DOB', key: 'patientDOB' },
    { label: 'Subscriber Name', key: 'subscriberName' },
    { label: 'Primary Member ID', key: 'primaryMemberId' },
    { label: 'Secondary Member ID', key: 'secMemberId' },
    { label: 'SSN', key: 'ssn' },
    { label: 'Insurance Name', key: 'insuranceName' },
    { label: 'Insurance Contact Number', key: 'insuranceContactNumber' },
    { label: 'Appointment Type', key: 'appointmentType' },
    { label: 'Appointment Date', key: 'appointmentDate' },
    { label: 'Appointment Time', key: 'appointmentTime' },
    { label: 'Scheduled On', key: 'scheduledOn' },
    { label: 'Scheduled Time', key: 'scheduledTime' },
    { label: 'Scheduled By', key: 'scheduledBy' },
    { label: 'Last Modified By', key: 'lastModifiedBy' },
    { label: 'Home Phone', key: 'homePhone' },
    { label: 'Work Phone', key: 'workPhone' },
    { label: 'Cellular Phone', key: 'cellularPhone' },
    { label: 'Plan Type By Scheduler', key: 'planTypeByScheduler' },
    { label: 'Appointment Note', key: 'appointmentNote' },
  ];

  const ivTeamValidationSchema = Yup.object({
    patientFoundOnPortal: Yup.string().required('Required'),
    statusOfCoverage: Yup.string().required('Status is required'),
    planType: Yup.string().required('Plan Type is required'),
    remarksByIVTeam: Yup.string().required('Required'),
    callBackRequired: Yup.string().required('Required'),
    esUpdateRequiredByPIT: Yup.string().required('Required'),
  });

  const ivTeamFormik = useFormik({
    initialValues: {
      patientFoundOnPortal: '',
      statusOfCoverage: '',
      planType: '',
      remarksByIVTeam: '',
      callBackRequired: '',
      esUpdateRequiredByPIT: '',
    },
    validationSchema: ivTeamValidationSchema,
    onSubmit: handleIVTeamSubmit,
  });

  // Update the PIT Team validation schema with conditional validation
  const pitTeamValidationSchema = Yup.object({
    followUpRemarksByPIT: Yup.string().required('Follow-up remarks are required'),
    notesToBeEnteredInES: Yup.string().required('ES notes are required'),
    textMessage: Yup.string().required('Text message is required'),
    dateOfCallMade: Yup.date().required('Call date is required'),
    agentNameForCall: Yup.string().required('Agent name is required'),
    firstEsUpdateRequiredByPit: Yup.string().required('Required'),

    // Conditional validation for second follow-up section
    followUpText: Yup.string().when('textMessage', {
      is: (val) => val === 'SENT',
      then: (schema) => schema.required('Follow-up text is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    dateOfFollowUpTextSent: Yup.date().when('textMessage', {
      is: (val) => val === 'SENT',
      then: (schema) => schema.required('Follow-up text date is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    agentNameForFollowUp: Yup.string().when('textMessage', {
      is: (val) => val === 'SENT',
      then: (schema) => schema.required('Follow-up agent name is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    secondEsUpdateRequiredByPit: Yup.string().when('textMessage', {
      is: (val) => val === 'SENT',
      then: (schema) => schema.required('Required'),
      otherwise: (schema) => schema.notRequired(),
    }),

    // Scheduling section fields - conditionally required
    schedulingAgentName: Yup.string().test(
      'conditionally-required',
      'Scheduling agent name is required',
      function (value) {
        const isRequired =
          this.parent._esUpdateRequiredByPIT === 'YES' ||
          this.parent.firstEsUpdateRequiredByPit === 'YES' ||
          this.parent.secondEsUpdateRequiredByPit === 'YES';
        return !isRequired || (isRequired && !!value);
      }
    ),
    dateWorked: Yup.date().test(
      'conditionally-required',
      'Date worked is required',
      function (value) {
        const isRequired =
          this.parent._esUpdateRequiredByPIT === 'YES' ||
          this.parent.firstEsUpdateRequiredByPit === 'YES' ||
          this.parent.secondEsUpdateRequiredByPit === 'YES';
        return !isRequired || (isRequired && !!value);
      }
    ),
  });

  // PIT Team Formik initialization
  const pitTeamFormik = useFormik({
    initialValues: {
      followUpRemarksByPIT: '',
      notesToBeEnteredInES: '',
      textMessage: '',
      dateOfCallMade: '',
      agentNameForCall: '',
      firstEsUpdateRequiredByPit: '',
      followUpText: '',
      dateOfFollowUpTextSent: '',
      agentNameForFollowUp: '',
      secondEsUpdateRequiredByPit: '',
      schedulingAgentName: '',
      dateWorked: '',
      _esUpdateRequiredByPIT: ivTeamFormik.values.esUpdateRequiredByPIT || '',
    },
    validationSchema: pitTeamValidationSchema,
    onSubmit: handlePITTeamSubmit,
  });

  useEffect(() => {
    // Pass the IV Team esUpdateRequiredByPIT value to the PIT Team formik for validation
    pitTeamFormik.setFieldValue(
      '_esUpdateRequiredByPIT',
      ivTeamFormik.values.esUpdateRequiredByPIT,
      false
    );
  }, [ivTeamFormik.values.esUpdateRequiredByPIT]);

  const auditTeamValidationSchema = Yup.object({
    remarks: Yup.string().required('Remarks are required'),
  });

  const auditTeamFormik = useFormik({
    initialValues: {
      remarks: '',
    },
    validationSchema: auditTeamValidationSchema,
    onSubmit: handleAuditTeamSubmit,
  });
  const resetModalState = () => {
    // Reset expanded section
    setExpanded('appointmentDetails');

    // Reset all form states
    ivTeamFormik.resetForm();
    pitTeamFormik.resetForm();
    auditTeamFormik.resetForm();

    // Reset any local component state if needed
    setLoading(false);
    setFirstFollowUpSubmitted(false);
  };

  // Then use this in the useEffect
  useEffect(() => {
    if (appointmentData) {
      resetModalState();
    }
  }, [appointmentData?.esAppointmentId]);

  // You can also call this when the modal closes if needed
  const handleClose = () => {
    resetModalState();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {appointmentData?.patientName}, {appointmentData?.patientId}
      </DialogTitle>
      <DialogContent>
        {/* Appointment Details Section */}
        <Accordion
          expanded={expanded === 'appointmentDetails'}
          onChange={handleAccordionChange('appointmentDetails')}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Appointment Details</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid container spacing={2} ml={0}>
                {fields.map(({ label, key }) => (
                  <Grid item xs={4} key={key}>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        {label}
                      </Typography>
                      <Typography>{appointmentData?.[key] || '-'}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
        {/* IV Team Section */}
        <Accordion expanded={expanded === 'ivTeam'} onChange={handleAccordionChange('ivTeam')}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>IV Team Section</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <form onSubmit={ivTeamFormik.handleSubmit}>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={4}>
                  <FormControl fullWidth>
                    <InputLabel>Patient Found On Portal</InputLabel>
                    <Select
                      name="patientFoundOnPortal"
                      value={ivTeamFormik.values.patientFoundOnPortal}
                      onChange={ivTeamFormik.handleChange}
                      error={
                        ivTeamFormik.touched.patientFoundOnPortal &&
                        Boolean(ivTeamFormik.errors.patientFoundOnPortal)
                      }
                    >
                      <MenuItem value="YES">Yes</MenuItem>
                      <MenuItem value="NO">No</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    name="statusOfCoverage"
                    label="Status Of Coverage"
                    value={ivTeamFormik.values.statusOfCoverage}
                    onChange={ivTeamFormik.handleChange}
                    error={
                      ivTeamFormik.touched.statusOfCoverage &&
                      Boolean(ivTeamFormik.errors.statusOfCoverage)
                    }
                    helperText={
                      ivTeamFormik.touched.statusOfCoverage && ivTeamFormik.errors.statusOfCoverage
                    }
                  />
                </Grid>

                {/* Office Information */}
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    name="planType"
                    label="Plan Type"
                    value={ivTeamFormik.values.planType}
                    onChange={ivTeamFormik.handleChange}
                    error={ivTeamFormik.touched.planType && Boolean(ivTeamFormik.errors.planType)}
                    helperText={ivTeamFormik.touched.planType && ivTeamFormik.errors.planType}
                  />
                </Grid>

                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    name="remarksByIVTeam"
                    label="Remarks By IV Team"
                    value={ivTeamFormik.values.remarksByIVTeam}
                    onChange={ivTeamFormik.handleChange}
                    error={
                      ivTeamFormik.touched.remarksByIVTeam &&
                      Boolean(ivTeamFormik.errors.remarksByIVTeam)
                    }
                    helperText={
                      ivTeamFormik.touched.remarksByIVTeam && ivTeamFormik.errors.remarksByIVTeam
                    }
                  />
                </Grid>
                <Grid item xs={4}>
                  <FormControl fullWidth>
                    <InputLabel>Call Back Required</InputLabel>
                    <Select
                      fullWidth
                      name="callBackRequired"
                      value={ivTeamFormik.values.callBackRequired}
                      onChange={ivTeamFormik.handleChange}
                      error={
                        ivTeamFormik.touched.callBackRequired &&
                        Boolean(ivTeamFormik.errors.callBackRequired)
                      }
                    >
                      <MenuItem value="YES">Yes</MenuItem>
                      <MenuItem value="NO">No</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={4}>
                  <FormControl fullWidth>
                    <InputLabel>ES Update Required By PIT</InputLabel>
                    <Select
                      fullWidth
                      name="esUpdateRequiredByPIT"
                      value={ivTeamFormik.values.esUpdateRequiredByPIT}
                      onChange={ivTeamFormik.handleChange}
                      error={
                        ivTeamFormik.touched.esUpdateRequiredByPIT &&
                        Boolean(ivTeamFormik.errors.esUpdateRequiredByPIT)
                      }
                    >
                      <MenuItem value="YES">Yes</MenuItem>
                      <MenuItem value="NO">No</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">
                    Completed by: {userDetails?.name || userDetails?.email || 'Current User'}
                    {ivTeamDetails?.id &&
                      ` | Completed on: ${new Date().toISOString().slice(0, 16) || 'Today'}`}
                  </Typography>
                </Grid>
              </Grid>
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button type="submit" variant="contained" disabled={loading} sx={{ minWidth: 120 }}>
                  {loading ? <CircularProgress size={24} /> : 'Submit IV'}
                </Button>
              </Box>
            </form>
          </AccordionDetails>
        </Accordion>
        {/* // PIT Team Section - Modified with separate submit buttons for each section */}
        <Accordion expanded={expanded === 'pitTeam'} onChange={handleAccordionChange('pitTeam')}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>PIT Team Section</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <form onSubmit={(e) => e.preventDefault()}>
              {/* First Follow-up Section */}
              <Box sx={{ mb: 3, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                  First Follow-up Section
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      name="followUpRemarksByPIT"
                      label="Follow-up Remarks"
                      value={pitTeamFormik.values.followUpRemarksByPIT}
                      onChange={pitTeamFormik.handleChange}
                      error={
                        pitTeamFormik.touched.followUpRemarksByPIT &&
                        Boolean(pitTeamFormik.errors.followUpRemarksByPIT)
                      }
                      helperText={
                        pitTeamFormik.touched.followUpRemarksByPIT &&
                        pitTeamFormik.errors.followUpRemarksByPIT
                      }
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      multiline
                      rows={2}
                      name="notesToBeEnteredInES"
                      label="ES Notes"
                      value={pitTeamFormik.values.notesToBeEnteredInES}
                      onChange={pitTeamFormik.handleChange}
                      error={
                        pitTeamFormik.touched.notesToBeEnteredInES &&
                        Boolean(pitTeamFormik.errors.notesToBeEnteredInES)
                      }
                      helperText={
                        pitTeamFormik.touched.notesToBeEnteredInES &&
                        pitTeamFormik.errors.notesToBeEnteredInES
                      }
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <FormControl fullWidth>
                      <InputLabel>Text Message</InputLabel>
                      <Select
                        fullWidth
                        name="textMessage"
                        value={pitTeamFormik.values.textMessage}
                        onChange={pitTeamFormik.handleChange}
                        error={
                          pitTeamFormik.touched.textMessage &&
                          Boolean(pitTeamFormik.errors.textMessage)
                        }
                      >
                        <MenuItem value="SENT">Sent</MenuItem>
                        <MenuItem value="NOTSENT">Not Sent</MenuItem>
                        <MenuItem value="LANDLINE">Land Line</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={4}>
                    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enUS}>
                      <DatePicker
                        label="Date of Call Made"
                        format="MM/dd/yyyy"
                        value={
                          pitTeamFormik.values.dateOfCallMade
                            ? new Date(pitTeamFormik.values.dateOfCallMade)
                            : null
                        }
                        onChange={(newDate) => {
                          pitTeamFormik.setFieldValue(
                            'dateOfCallMade',
                            newDate ? format(newDate, "yyyy-MM-dd'T'HH:mm") : ''
                          );
                        }}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            error:
                              pitTeamFormik.touched.dateOfCallMade &&
                              Boolean(pitTeamFormik.errors.dateOfCallMade),
                            helperText:
                              pitTeamFormik.touched.dateOfCallMade &&
                              pitTeamFormik.errors.dateOfCallMade,
                            sx: {
                              width: '100%',
                              '& .MuiInputBase-root': {
                                height: '56px',
                              },
                              '& .MuiOutlinedInput-input': {
                                padding: '13px 14px',
                              },
                            },
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </Grid>
                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      name="agentNameForCall"
                      label="Agent Name for Call"
                      value={pitTeamFormik.values.agentNameForCall}
                      onChange={pitTeamFormik.handleChange}
                      error={
                        pitTeamFormik.touched.agentNameForCall &&
                        Boolean(pitTeamFormik.errors.agentNameForCall)
                      }
                      helperText={
                        pitTeamFormik.touched.agentNameForCall &&
                        pitTeamFormik.errors.agentNameForCall
                      }
                    // disabled={true} // Disable the field
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <FormControl fullWidth>
                      <InputLabel>ES Update Required By PIT</InputLabel>
                      <Select
                        fullWidth
                        name="firstEsUpdateRequiredByPit"
                        value={pitTeamFormik.values.firstEsUpdateRequiredByPit}
                        onChange={pitTeamFormik.handleChange}
                        error={
                          pitTeamFormik.touched.firstEsUpdateRequiredByPit &&
                          Boolean(pitTeamFormik.errors.firstEsUpdateRequiredByPit)
                        }
                      >
                        <MenuItem value="YES">Yes</MenuItem>
                        <MenuItem value="NO">No</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    disabled={loading}
                    sx={{ minWidth: 160 }}
                    onClick={() => handleSubmitFirstFollowUp()}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Submit First Follow-up'}
                  </Button>
                </Box>
              </Box>

              {/* Second Follow-up Section */}
              <Box
                sx={{
                  mb: 3,
                  p: 2,
                  border: '1px solid #e0e0e0',
                  borderRadius: 1,
                  backgroundColor:
                    pitTeamFormik.values.textMessage !== 'SENT' || !firstFollowUpSubmitted
                      ? '#f5f5f5'
                      : 'transparent',
                }}
              >
                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                  Second Follow-up Section
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      name="followUpText"
                      label="Follow-up Text"
                      value={pitTeamFormik.values.followUpText}
                      onChange={pitTeamFormik.handleChange}
                      error={
                        pitTeamFormik.touched.followUpText &&
                        Boolean(pitTeamFormik.errors.followUpText)
                      }
                      helperText={
                        pitTeamFormik.touched.followUpText && pitTeamFormik.errors.followUpText
                      }
                      disabled={
                        pitTeamFormik.values.textMessage !== 'SENT' || !firstFollowUpSubmitted
                      }
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enUS}>
                      <DatePicker
                        label="Date of Follow-up Text Sent"
                        format="MM/dd/yyyy"
                        value={
                          pitTeamFormik.values.dateOfFollowUpTextSent
                            ? new Date(pitTeamFormik.values.dateOfFollowUpTextSent)
                            : null
                        }
                        onChange={(newDate) => {
                          pitTeamFormik.setFieldValue(
                            'dateOfFollowUpTextSent',
                            newDate ? format(newDate, "yyyy-MM-dd'T'HH:mm") : ''
                          );
                        }}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            error:
                              pitTeamFormik.touched.dateOfFollowUpTextSent &&
                              Boolean(pitTeamFormik.errors.dateOfFollowUpTextSent),
                            helperText:
                              pitTeamFormik.touched.dateOfFollowUpTextSent &&
                              pitTeamFormik.errors.dateOfFollowUpTextSent,
                            sx: {
                              width: '100%',
                              '& .MuiInputBase-root': {
                                height: '56px',
                              },
                              '& .MuiOutlinedInput-input': {
                                padding: '13px 14px',
                              },
                            },
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </Grid>

                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      name="agentNameForFollowUp"
                      label="Agent Name for Follow-up"
                      value={pitTeamFormik.values.agentNameForFollowUp}
                      onChange={pitTeamFormik.handleChange}
                      error={
                        pitTeamFormik.touched.agentNameForFollowUp &&
                        Boolean(pitTeamFormik.errors.agentNameForFollowUp)
                      }
                      helperText={
                        pitTeamFormik.touched.agentNameForFollowUp &&
                        pitTeamFormik.errors.agentNameForFollowUp
                      }
                      disabled={true} // Disable the field
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <FormControl fullWidth>
                      <InputLabel>ES Update Required By PIT</InputLabel>
                      <Select
                        fullWidth
                        name="secondEsUpdateRequiredByPit"
                        value={pitTeamFormik.values.secondEsUpdateRequiredByPit}
                        onChange={pitTeamFormik.handleChange}
                        error={
                          pitTeamFormik.touched.secondEsUpdateRequiredByPit &&
                          Boolean(pitTeamFormik.errors.secondEsUpdateRequiredByPit)
                        }
                      >
                        <MenuItem value="YES">Yes</MenuItem>
                        <MenuItem value="NO">No</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    disabled={
                      loading ||
                      pitTeamFormik.values.textMessage !== 'SENT' ||
                      !firstFollowUpSubmitted
                    }
                    sx={{ minWidth: 160 }}
                    onClick={() => handleSubmitSecondFollowUp()}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Submit Second Follow-up'}
                  </Button>
                </Box>
              </Box>

              {/* Scheduling Section */}
              <Box
                sx={{
                  mb: 3,
                  p: 2,
                  border: '1px solid #e0e0e0',
                  borderRadius: 1,
                  backgroundColor:
                    ivTeamFormik.values.esUpdateRequiredByPIT === 'YES' ||
                      pitTeamFormik.values.firstEsUpdateRequiredByPit === 'YES' ||
                      pitTeamFormik.values.secondEsUpdateRequiredByPit === 'YES'
                      ? 'transparent'
                      : '#f5f5f5',
                  display:
                    ivTeamFormik.values.esUpdateRequiredByPIT === 'YES' ||
                      pitTeamFormik.values.firstEsUpdateRequiredByPit === 'YES' ||
                      pitTeamFormik.values.secondEsUpdateRequiredByPit === 'YES'
                      ? 'block'
                      : 'none',
                }}
              >
                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                  Scheduling Section
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      name="schedulingAgentName"
                      label="Scheduling Agent Name"
                      value={pitTeamFormik.values.schedulingAgentName}
                      onChange={pitTeamFormik.handleChange}
                      error={
                        pitTeamFormik.touched.schedulingAgentName &&
                        Boolean(pitTeamFormik.errors.schedulingAgentName)
                      }
                      helperText={
                        pitTeamFormik.touched.schedulingAgentName &&
                        pitTeamFormik.errors.schedulingAgentName
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enUS}>
                      <DatePicker
                        label="Date Worked"
                        format="MM/dd/yyyy"
                        value={
                          pitTeamFormik.values.dateWorked
                            ? new Date(pitTeamFormik.values.dateWorked)
                            : null
                        }
                        onChange={(newDate) => {
                          pitTeamFormik.setFieldValue(
                            'dateWorked',
                            newDate ? format(newDate, "yyyy-MM-dd'T'HH:mm") : ''
                          );
                        }}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            error:
                              pitTeamFormik.touched.dateWorked &&
                              Boolean(pitTeamFormik.errors.dateWorked),
                            helperText:
                              pitTeamFormik.touched.dateWorked && pitTeamFormik.errors.dateWorked,
                            InputProps: {
                              readOnly: true,
                            },
                            sx: {
                              width: '100%',
                              '& .MuiInputBase-root': {
                                height: '56px',
                              },
                              '& .MuiOutlinedInput-input': {
                                padding: '13px 14px',
                              },
                            },
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    disabled={
                      loading ||
                      (ivTeamFormik.values.esUpdateRequiredByPIT !== 'YES' &&
                        pitTeamFormik.values.firstEsUpdateRequiredByPit !== 'YES' &&
                        pitTeamFormik.values.secondEsUpdateRequiredByPit !== 'YES')
                    }
                    sx={{ minWidth: 160 }}
                    onClick={() => handleSubmitScheduling()}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Submit Scheduling'}
                  </Button>
                </Box>
              </Box>
            </form>
          </AccordionDetails>
        </Accordion>
        {/* Audit Team Section */}
        <Accordion
          expanded={expanded === 'auditTeam'}
          onChange={handleAccordionChange('auditTeam')}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Audit Team Section</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <form onSubmit={auditTeamFormik.handleSubmit}>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    name="remarks"
                    label="Remarks"
                    value={auditTeamFormik.values.remarks}
                    onChange={auditTeamFormik.handleChange}
                    error={
                      auditTeamFormik.touched.remarks && Boolean(auditTeamFormik.errors.remarks)
                    }
                    helperText={auditTeamFormik.touched.remarks && auditTeamFormik.errors.remarks}
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button type="submit" variant="contained" disabled={loading} sx={{ minWidth: 120 }}>
                  {loading ? <CircularProgress size={24} /> : 'Submit Audit'}
                </Button>
              </Box>

              {auditTeamDetails?.id && (
                <Box sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Last updated by: {auditTeamDetails.completedBy || 'Unknown'}
                  </Typography>
                </Box>
              )}
            </form>
          </AccordionDetails>
        </Accordion>
      </DialogContent>
      <Divider />
    </Dialog>
  );
};

export default AppointmentDetailModal;
