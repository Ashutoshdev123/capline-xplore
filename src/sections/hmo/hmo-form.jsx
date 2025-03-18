/* eslint-disable func-names */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/jsx-boolean-value */
/* eslint-disable unused-imports/no-unused-imports */
/* eslint-disable object-shorthand */
/* eslint-disable no-unused-vars */
/* eslint-disable perfectionist/sort-named-imports */
/* eslint-disable perfectionist/sort-imports */

import { Formik, Form, useFormik } from 'formik';
import * as Yup from 'yup';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DownloadIcon from '@mui/icons-material/Download';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useLocation, useNavigate } from 'react-router-dom';
import LinearProgress from '@mui/material/LinearProgress';
import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  CircularProgress,
  Divider,
  Snackbar,
  Alert,
  Slide,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Tooltip,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { HMO_FORM_ACTIONS } from 'src/redux/hmo-form/actions';
import PropTypes from 'prop-types';

import { PATIENT_ACTIONS } from 'src/redux/patient/action';

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: 300,
    },
  },
};
const FORM_FIELDS = {
  OFFICE: 'officeId',
  INSURANCE: 'insuranceName',
  PROVIDER_NAME: 'providerName',
  PATIENT_ID: 'patientId',
  MEMBER_ID: 'memberId',
  PROVIDER_NETWORK: 'providerNetwork',
  SECONDARY_PROVIDER_NAME: 'secondaryProviderName',
  SECONDARY_PROVIDER_NETWORK: 'secondaryProviderNetwork',
  PATIENT_NAME: 'patientName',
  APPOINTMENT_DATE: 'appointmentDate',
  PCS_NAME: 'pcsName',
  PATIENT_DOB: 'patientDOB',
  ASSIGNED_OFFICE: 'assignedToOffice',
  COVERAGE_BOOK: 'coverageBook',
  SUBSCRIBER_NAME: 'subscriberName',
  EMPLOYER_NAME: 'employerName',
  FEE_SCHEDULE: 'feeSchedule',
  SUBSCRIBER_DOB: 'subscriberDOB',
  GROUP_NUMBER: 'groupNumber',
  SOURCE: 'source',
  BENEFITS_VERIFIED_BY: 'benefitsVerifiedBy',
  VERIFIED_DATE: 'verifiedOnDate',
  REMARKS: 'remarksForOffice',
};

const FormTextField = ({ field, form: { touched, errors }, label, type = 'text', ...props }) => (
  <TextField
    fullWidth
    label={label}
    type={type}
    error={touched[field.name] && Boolean(errors[field.name])}
    helperText={touched[field.name] && errors[field.name]}
    {...field}
    {...props}
  />
);

FormTextField.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
};
const validationSchema = Yup.object().shape({
  [FORM_FIELDS.OFFICE]: Yup.string().required('Office is required'),
  [FORM_FIELDS.INSURANCE]: Yup.string().required('Insurance name is required'),
  [FORM_FIELDS.PROVIDER_NAME]: Yup.string().required('Provider name is required'),
  [FORM_FIELDS.PATIENT_NAME]: Yup.string().required('Patient name is required'),
  [FORM_FIELDS.PATIENT_ID]: Yup.string().required('Patient ID is required'),
  [FORM_FIELDS.MEMBER_ID]: Yup.string().required('Member ID is required'),
  [FORM_FIELDS.PROVIDER_NETWORK]: Yup.string().required('Provider network is required'),
  [FORM_FIELDS.APPOINTMENT_DATE]: Yup.date().required('Appointment date is required'),
  [FORM_FIELDS.PCS_NAME]: Yup.string().required('PCS name is required'),
  [FORM_FIELDS.COVERAGE_BOOK]: Yup.string().required('Coverage Book is required'),
  [FORM_FIELDS.PATIENT_DOB]: Yup.date().required('Patient DOB is required'),
  [FORM_FIELDS.ASSIGNED_OFFICE]: Yup.boolean().required('Assignment status is required'),
  [FORM_FIELDS.SUBSCRIBER_NAME]: Yup.string().required('Subscriber name is required'),
  [FORM_FIELDS.SUBSCRIBER_DOB]: Yup.date().required('Subscriber DOB is required'),
  [FORM_FIELDS.FEE_SCHEDULE]: Yup.string().required('Fee Schedule is required'),
  [FORM_FIELDS.EMPLOYER_NAME]: Yup.string().required('Emp Name is required'),
  [FORM_FIELDS.GROUP_NUMBER]: Yup.string().required('Group No. is required'),
  [FORM_FIELDS.SOURCE]: Yup.string().required('Source is required'),
  [FORM_FIELDS.BENEFITS_VERIFIED_BY]: Yup.string().required('Enter your Name'),
  [FORM_FIELDS.VERIFIED_DATE]: Yup.string().required('Date is Required'),
  [FORM_FIELDS.SECONDARY_PROVIDER_NAME]: Yup.string().test(
    'conditional-required',
    'Secondary Provider Name is required',
    function (value) {
      return !this.parent.hasMultipleProviders || (this.parent.hasMultipleProviders && value);
    }
  ),
  [FORM_FIELDS.SECONDARY_PROVIDER_NETWORK]: Yup.string().test(
    'conditional-required',
    'Secondary Provider Network is required',
    function (value) {
      return !this.parent.hasMultipleProviders || (this.parent.hasMultipleProviders && value);
    }
  ),
});

const initialValues = {
  [FORM_FIELDS.OFFICE]: '',
  [FORM_FIELDS.PATIENT_ID]: '',
  [FORM_FIELDS.PATIENT_NAME]: '',
  [FORM_FIELDS.PATIENT_DOB]: null,
  [FORM_FIELDS.SUBSCRIBER_NAME]: '',
  [FORM_FIELDS.SUBSCRIBER_DOB]: null,
  [FORM_FIELDS.INSURANCE]: '',
  [FORM_FIELDS.MEMBER_ID]: '',
  [FORM_FIELDS.APPOINTMENT_DATE]: null,
  [FORM_FIELDS.ASSIGNED_OFFICE]: null,
  [FORM_FIELDS.EMPLOYER_NAME]: '',
  [FORM_FIELDS.GROUP_NUMBER]: '',
  [FORM_FIELDS.PROVIDER_NAME]: '',
  [FORM_FIELDS.PROVIDER_NETWORK]: '',
  [FORM_FIELDS.SECONDARY_PROVIDER_NAME]: '',
  [FORM_FIELDS.SECONDARY_PROVIDER_NETWORK]: '',
  [FORM_FIELDS.PCS_NAME]: '',
  [FORM_FIELDS.COVERAGE_BOOK]: '',
  [FORM_FIELDS.FEE_SCHEDULE]: '',
  [FORM_FIELDS.SOURCE]: '',
  [FORM_FIELDS.BENEFITS_VERIFIED_BY]: '',
  [FORM_FIELDS.VERIFIED_DATE]: null,
  [FORM_FIELDS.REMARKS]: '',
  status: 1,
};
const HMOForm = () => {
  const location = useLocation();
  const formikRef = useRef(null);
  const formDataFromSearch = location.state?.formData;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [hasMultipleProviders, setHasMultipleProviders] = useState(false);
  const [providerLoading, setProviderLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });
  const [successDialog, setSuccessDialog] = useState({
    open: false,
    ivfId: null,
  });

  const loadData = () => {
    dispatch({
      type: PATIENT_ACTIONS.GET_OFFICES,
      payload: {
        queryParams: {},
      },
    });
  };

  const getInitialValues = () => {
    if (formDataFromSearch) {
      return {
        ...initialValues,
        ...formDataFromSearch,
      };
    }
    return initialValues;
  };
  const {
    officeData,
    hmoInsuranceDropDownData,
    pcsDropDownData,
    loading,
    savedFormId,
    providerData,
  } = useSelector((state) => ({
    officeData: state.patientReducer.officeData,
    hmoInsuranceDropDownData: state.hmoFormReducer.hmoInsuranceDropDownData,
    pcsDropDownData: state.hmoFormReducer.pcsDropDownData,
    loading: state.hmoFormReducer.loading,
    savedFormId: state.hmoFormReducer.savedFormId,
    providerData: state.hmoFormReducer.providerData,
  }));

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    dispatch({ type: HMO_FORM_ACTIONS.GET_HMO_INSURANCE_DATA });
  }, [dispatch]);

  const handleOfficeOrDateChange = useCallback(
    (setFieldValue) => async (event, fieldName) => {
      const newValue = event.target.value;
      setFieldValue(fieldName, newValue);

      // Get current values from formik ref
      const currentValues = formikRef.current?.values || {};
      const officeId =
        fieldName === FORM_FIELDS.OFFICE ? newValue : currentValues[FORM_FIELDS.OFFICE];
      const appointmentDate =
        fieldName === FORM_FIELDS.APPOINTMENT_DATE
          ? newValue
          : currentValues[FORM_FIELDS.APPOINTMENT_DATE];

      if (officeId && appointmentDate) {
        setProviderLoading(true);
        dispatch({
          type: HMO_FORM_ACTIONS.GET_PROVIDER_FROM_SHEET,
          payload: {
            officeId,
            appointmentDate,
          },
        });
      }
    },
    [dispatch]
  );

  // Update the useEffect for provider data
  useEffect(() => {
    if (providerData && formikRef.current) {
      console.log('Provider Data Updated:', providerData);
      setProviderLoading(false);
      setHasMultipleProviders(providerData.hasMultipleProviders || false);

      // Use formikRef to set values
      if (providerData.primaryProvider) {
        formikRef.current.setFieldValue(FORM_FIELDS.PROVIDER_NAME, providerData.primaryProvider);
      }

      if (providerData.hasMultipleProviders && providerData.secondaryProvider) {
        formikRef.current.setFieldValue(
          FORM_FIELDS.SECONDARY_PROVIDER_NAME,
          providerData.secondaryProvider
        );
      } else {
        formikRef.current.setFieldValue(FORM_FIELDS.SECONDARY_PROVIDER_NAME, '');
        formikRef.current.setFieldValue(FORM_FIELDS.SECONDARY_PROVIDER_NETWORK, '');
      }
    }
  }, [providerData]);
  const handleInsuranceChange = useCallback(
    (setFieldValue) => (event) => {
      const insuranceId = event.target.value;
      setFieldValue(FORM_FIELDS.INSURANCE, insuranceId);

      dispatch({
        type: HMO_FORM_ACTIONS.GET_PCS_BY_INSURANCE_ID,
        payload: { queryParams: { id: insuranceId } },
      });
    },
    [dispatch]
  );
  const handleSubPlanChange = useCallback(
    (setFieldValue) => (event) => {
      const planId = event.target.value;

      const selectedPlan = pcsDropDownData?.find((plan) => plan.id === planId);

      if (selectedPlan) {
        setFieldValue(FORM_FIELDS.PCS_NAME, planId);
        setFieldValue(FORM_FIELDS.COVERAGE_BOOK, selectedPlan.coverageBook || '');
      }
    },
    [pcsDropDownData]
  );

  const handleFormSubmit = useCallback(
    (values, formikHelpers) => {
      const formPayload = {
        patientId: values.patientId,
        patientName: values.patientName,
        patientDOB: values.patientDOB,
        subscriberName: values.subscriberName,
        subscriberDOB: values.subscriberDOB,
        insuranceName: values.insuranceName,
        memberId: values.memberId,
        appointmentDate: values.appointmentDate,
        assignedToOffice: Boolean(values.assignedToOffice),
        employerName: values.employerName,
        groupNumber: values.groupNumber,
        providerName: values.providerName,
        providerNetwork: values.providerNetwork,
        pcsName: values.pcsName,
        coverageBook: values.coverageBook,
        feeSchedule: values.feeSchedule,
        source: values.source,
        benefitsVerifiedBy: values.benefitsVerifiedBy,
        verifiedOnDate: values.verifiedOnDate,
        remarksForOffice: values.remarksForOffice,
        status: 1,
        officeId: values.officeId,
        hmoIvfId: values.hmoIvfId,
        secondaryProviderName: hasMultipleProviders ? values.secondaryProviderName : null,
        secondaryProviderNetwork: hasMultipleProviders ? values.secondaryProviderNetwork : null,
      };

      setConfirmDialog(false);
      dispatch({
        type: HMO_FORM_ACTIONS.SAVE_HMO_FORM,
        payload: {
          data: formPayload,
          onSuccess: (response) => {
            setSuccessDialog({
              open: true,
              ivfId: response.data.hmoIvfId,
            });
            // formikHelpers.resetForm();
            formikHelpers.setSubmitting(false);
          },
          onFailure: () => {
            setSnackbar({
              open: true,
              message: 'Error submitting form',
              severity: 'error',
            });
            formikHelpers.setSubmitting(false);
          },
        },
      });
    },
    [dispatch, hasMultipleProviders]
  );

  useEffect(() => {
    if (formDataFromSearch && formDataFromSearch.insuranceName) {
      dispatch({
        type: HMO_FORM_ACTIONS.GET_PCS_BY_INSURANCE_ID,
        payload: { queryParams: { id: formDataFromSearch.insuranceName } },
      });
    }
  }, [formDataFromSearch, dispatch]);
  

  return (
    <Container maxWidth="xl">
      <Divider />
      <Card sx={{ width: '100%', margin: 'auto', p: 2 }}>
        <CardContent>
          <Box
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}
          >
            <Typography variant="h4">HMO IV Form</Typography>
            <Tooltip title="Search HMO IV Forms">
              <IconButton onClick={() => navigate('/hmo/hmo-search')} aria-label="search forms">
                <SearchIcon />
              </IconButton>
            </Tooltip>
          </Box>
          <Formik
            innerRef={formikRef}
            initialValues={getInitialValues()}
            validationSchema={validationSchema}
            onSubmit={handleFormSubmit}
            enableReinitialize={true}
          >
            {({ values, touched, errors, setFieldValue, submitForm, isSubmitting }) => (
              <Form>
                <Grid container spacing={2}>
                  {/* Office Selection */}
                  {/* <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <InputLabel>Office Name</InputLabel>
                      <Select
                        value={values[FORM_FIELDS.OFFICE]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.OFFICE, e.target.value)}
                        label="Office Name"
                        error={touched[FORM_FIELDS.OFFICE] && Boolean(errors[FORM_FIELDS.OFFICE])}
                      >
                        {officeData?.map(({ id, officeName }) => (
                          <MenuItem key={id} value={id}>
                            {officeName}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid> */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <InputLabel>Office Name</InputLabel>
                      <Select
                        value={values[FORM_FIELDS.OFFICE]}
                        // onChange={(e) => {
                        //   const newValue = e.target.value;
                        //   setFieldValue(FORM_FIELDS.OFFICE, newValue);
                        //   handleOfficeOrDateChange(
                        //     {
                        //       ...values,
                        //       [FORM_FIELDS.OFFICE]: newValue,
                        //     },
                        //     setFieldValue
                        //   );
                        // }}
                        onChange={(e) =>
                          handleOfficeOrDateChange(setFieldValue)(e, FORM_FIELDS.OFFICE)
                        }
                        label="Office Name"
                        error={touched[FORM_FIELDS.OFFICE] && Boolean(errors[FORM_FIELDS.OFFICE])}
                      >
                        {officeData?.map(({ id, officeName }) => (
                          <MenuItem key={id} value={id}>
                            {officeName}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Insurance Name - Dropdown */}
                  <Grid item xs={12} sm={3} md={3} lg={3} xl={3}>
                    <FormControl fullWidth variant="outlined">
                      <InputLabel>Insurance Name</InputLabel>
                      <Select
                        value={values[FORM_FIELDS.INSURANCE]}
                        onChange={handleInsuranceChange(setFieldValue)}
                        label="Insurance Name"
                        error={
                          touched[FORM_FIELDS.INSURANCE] && Boolean(errors[FORM_FIELDS.INSURANCE])
                        }
                      >
                        {hmoInsuranceDropDownData?.map(({ id, insuranceName }) => (
                          <MenuItem key={id} value={id}>
                            {insuranceName}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          label="Appointment Date"
                          value={
                            values[FORM_FIELDS.APPOINTMENT_DATE]
                              ? new Date(values[FORM_FIELDS.APPOINTMENT_DATE])
                              : null
                          }
                          onChange={(newValue) => {
                            const event = {
                              target: {
                                value: newValue ? newValue.toISOString().split('T')[0] : null,
                              },
                            };
                            handleOfficeOrDateChange(setFieldValue)(
                              event,
                              FORM_FIELDS.APPOINTMENT_DATE
                            );
                          }}
                          slotProps={{
                            textField: {
                              error:
                                touched[FORM_FIELDS.APPOINTMENT_DATE] &&
                                Boolean(errors[FORM_FIELDS.APPOINTMENT_DATE]),
                              helperText:
                                touched[FORM_FIELDS.APPOINTMENT_DATE] &&
                                errors[FORM_FIELDS.APPOINTMENT_DATE],
                            },
                          }}
                          format="MM/dd/yyyy"
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>
                  {/* Provider Name */}
                  {/* <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Provider Name"
                        value={values[FORM_FIELDS.PROVIDER_NAME]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.PROVIDER_NAME, e.target.value)}
                        error={
                          touched[FORM_FIELDS.PROVIDER_NAME] &&
                          Boolean(errors[FORM_FIELDS.PROVIDER_NAME])
                        }
                        helperText={
                          touched[FORM_FIELDS.PROVIDER_NAME] && errors[FORM_FIELDS.PROVIDER_NAME]
                        }
                      />
                    </FormControl>
                  </Grid> */}

                  {/* Patient ID */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Patient ID"
                        value={values[FORM_FIELDS.PATIENT_ID]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.PATIENT_ID, e.target.value)}
                        error={
                          touched[FORM_FIELDS.PATIENT_ID] && Boolean(errors[FORM_FIELDS.PATIENT_ID])
                        }
                        helperText={
                          touched[FORM_FIELDS.PATIENT_ID] && errors[FORM_FIELDS.PATIENT_ID]
                        }
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Provider Name"
                        value={values[FORM_FIELDS.PROVIDER_NAME]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.PROVIDER_NAME, e.target.value)}
                        error={
                          touched[FORM_FIELDS.PROVIDER_NAME] &&
                          Boolean(errors[FORM_FIELDS.PROVIDER_NAME])
                        }
                        helperText={
                          touched[FORM_FIELDS.PROVIDER_NAME] && errors[FORM_FIELDS.PROVIDER_NAME]
                        }
                      />
                      {providerLoading && (
                        <Box sx={{ width: '95%', position: 'absolute', bottom: -5, marginLeft: 1 }}>
                          <LinearProgress
                            sx={{
                              height: 2,
                              '& .MuiLinearProgress-bar': {
                                height: 1,
                              },
                            }}
                          />
                        </Box>
                      )}
                    </FormControl>
                  </Grid>

                  {/* Provider Network */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <InputLabel>Provider Network</InputLabel>
                      <Select
                        value={values[FORM_FIELDS.PROVIDER_NETWORK]}
                        onChange={(e) =>
                          setFieldValue(FORM_FIELDS.PROVIDER_NETWORK, e.target.value)
                        }
                        label="Provider Network"
                        error={
                          touched[FORM_FIELDS.PROVIDER_NETWORK] &&
                          Boolean(errors[FORM_FIELDS.PROVIDER_NETWORK])
                        }
                      >
                        <MenuItem value="In">IN</MenuItem>
                        <MenuItem value="Out">OUT</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  {/* Secondary Provider Fields - Only shown when hasMultipleProviders is true */}
                  {hasMultipleProviders && (
                    <>
                      <Grid item xs={12} sm={3}>
                        <FormControl fullWidth>
                          <TextField
                            label="Secondary Provider Name"
                            value={values[FORM_FIELDS.SECONDARY_PROVIDER_NAME]}
                            onChange={(e) =>
                              setFieldValue(FORM_FIELDS.SECONDARY_PROVIDER_NAME, e.target.value)
                            }
                            error={
                              touched[FORM_FIELDS.SECONDARY_PROVIDER_NAME] &&
                              Boolean(errors[FORM_FIELDS.SECONDARY_PROVIDER_NAME])
                            }
                            helperText={
                              touched[FORM_FIELDS.SECONDARY_PROVIDER_NAME] &&
                              errors[FORM_FIELDS.SECONDARY_PROVIDER_NAME]
                            }
                          />
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={3}>
                        <FormControl fullWidth>
                          <InputLabel>Secondary Provider Network</InputLabel>
                          <Select
                            value={values[FORM_FIELDS.SECONDARY_PROVIDER_NETWORK]}
                            onChange={(e) =>
                              setFieldValue(FORM_FIELDS.SECONDARY_PROVIDER_NETWORK, e.target.value)
                            }
                            label="Secondary Provider Network"
                            error={
                              touched[FORM_FIELDS.SECONDARY_PROVIDER_NETWORK] &&
                              Boolean(errors[FORM_FIELDS.SECONDARY_PROVIDER_NETWORK])
                            }
                          >
                            <MenuItem value="In">IN</MenuItem>
                            <MenuItem value="Out">OUT</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                    </>
                  )}
                  {/* Member ID */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Member ID"
                        value={values[FORM_FIELDS.MEMBER_ID]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.MEMBER_ID, e.target.value)}
                        error={
                          touched[FORM_FIELDS.MEMBER_ID] && Boolean(errors[FORM_FIELDS.MEMBER_ID])
                        }
                        helperText={touched[FORM_FIELDS.MEMBER_ID] && errors[FORM_FIELDS.MEMBER_ID]}
                      />
                    </FormControl>
                  </Grid>

                  {/* Patient Name */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Patient Name"
                        value={values[FORM_FIELDS.PATIENT_NAME]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.PATIENT_NAME, e.target.value)}
                        error={
                          touched[FORM_FIELDS.PATIENT_NAME] &&
                          Boolean(errors[FORM_FIELDS.PATIENT_NAME])
                        }
                        helperText={
                          touched[FORM_FIELDS.PATIENT_NAME] && errors[FORM_FIELDS.PATIENT_NAME]
                        }
                      />
                    </FormControl>
                  </Grid>

                  {/* Appointment Date */}
                  {/* <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Appointment Date"
                        type="date"
                        value={values[FORM_FIELDS.APPOINTMENT_DATE]}
                        onChange={(e) =>
                          setFieldValue(FORM_FIELDS.APPOINTMENT_DATE, e.target.value)
                        }
                        InputLabelProps={{ shrink: true }}
                        error={
                          touched[FORM_FIELDS.APPOINTMENT_DATE] &&
                          Boolean(errors[FORM_FIELDS.APPOINTMENT_DATE])
                        }
                        helperText={
                          touched[FORM_FIELDS.APPOINTMENT_DATE] &&
                          errors[FORM_FIELDS.APPOINTMENT_DATE]
                        }
                      />
                    </FormControl>
                  </Grid> */}

                  {/* PCS Name */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <InputLabel>PCS Name</InputLabel>
                      <Select
                        value={values[FORM_FIELDS.PCS_NAME]}
                        onChange={handleSubPlanChange(setFieldValue)}
                        label="PCS Name"
                        error={
                          touched[FORM_FIELDS.PCS_NAME] && Boolean(errors[FORM_FIELDS.PCS_NAME])
                        }
                      >
                        {pcsDropDownData?.map(({ id, pcsName }) => (
                          <MenuItem key={id} value={id}>
                            {pcsName}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Patient DOB */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          label="Patient DOB"
                          value={
                            values[FORM_FIELDS.PATIENT_DOB]
                              ? new Date(values[FORM_FIELDS.PATIENT_DOB])
                              : null
                          }
                          onChange={(newValue) => {
                            setFieldValue(
                              FORM_FIELDS.PATIENT_DOB,
                              newValue ? newValue.toISOString().split('T')[0] : null
                            );
                          }}
                          slotProps={{
                            textField: {
                              error:
                                touched[FORM_FIELDS.PATIENT_DOB] &&
                                Boolean(errors[FORM_FIELDS.PATIENT_DOB]),
                              helperText:
                                touched[FORM_FIELDS.PATIENT_DOB] && errors[FORM_FIELDS.PATIENT_DOB],
                            },
                          }}
                          format="MM/dd/yyyy"
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>

                  {/* Assigned to Office */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <InputLabel>Assigned to Office</InputLabel>
                      <Select
                        value={values[FORM_FIELDS.ASSIGNED_OFFICE]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.ASSIGNED_OFFICE, e.target.value)}
                        label="Assigned to Office"
                        error={
                          touched[FORM_FIELDS.ASSIGNED_OFFICE] &&
                          Boolean(errors[FORM_FIELDS.ASSIGNED_OFFICE])
                        }
                      >
                        <MenuItem value={true}>Yes</MenuItem>
                        <MenuItem value={false}>No</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Coverage Book */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Coverage Book"
                        value={values[FORM_FIELDS.COVERAGE_BOOK]}
                        InputProps={{ readOnly: true }}
                        error={
                          touched[FORM_FIELDS.COVERAGE_BOOK] &&
                          Boolean(errors[FORM_FIELDS.COVERAGE_BOOK])
                        }
                        helperText={
                          touched[FORM_FIELDS.COVERAGE_BOOK] && errors[FORM_FIELDS.COVERAGE_BOOK]
                        }
                      />
                    </FormControl>
                  </Grid>

                  {/* Subscriber Name */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Subscriber Name"
                        value={values[FORM_FIELDS.SUBSCRIBER_NAME]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.SUBSCRIBER_NAME, e.target.value)}
                        error={
                          touched[FORM_FIELDS.SUBSCRIBER_NAME] &&
                          Boolean(errors[FORM_FIELDS.SUBSCRIBER_NAME])
                        }
                        helperText={
                          touched[FORM_FIELDS.SUBSCRIBER_NAME] &&
                          errors[FORM_FIELDS.SUBSCRIBER_NAME]
                        }
                      />
                    </FormControl>
                  </Grid>

                  {/* Employer Name */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Employer Name"
                        value={values[FORM_FIELDS.EMPLOYER_NAME]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.EMPLOYER_NAME, e.target.value)}
                        error={
                          touched[FORM_FIELDS.EMPLOYER_NAME] &&
                          Boolean(errors[FORM_FIELDS.EMPLOYER_NAME])
                        }
                        helperText={
                          touched[FORM_FIELDS.EMPLOYER_NAME] && errors[FORM_FIELDS.EMPLOYER_NAME]
                        }
                      />
                    </FormControl>
                  </Grid>

                  {/* Fee Schedule */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Fee Schedule"
                        value={values[FORM_FIELDS.FEE_SCHEDULE]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.FEE_SCHEDULE, e.target.value)}
                        error={
                          touched[FORM_FIELDS.FEE_SCHEDULE] &&
                          Boolean(errors[FORM_FIELDS.FEE_SCHEDULE])
                        }
                        helperText={
                          touched[FORM_FIELDS.FEE_SCHEDULE] && errors[FORM_FIELDS.FEE_SCHEDULE]
                        }
                      />
                    </FormControl>
                  </Grid>

                  {/* Subscriber DOB */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          label="Subscriber DOB"
                          value={
                            values[FORM_FIELDS.SUBSCRIBER_DOB]
                              ? new Date(values[FORM_FIELDS.SUBSCRIBER_DOB])
                              : null
                          }
                          onChange={(newValue) => {
                            setFieldValue(
                              FORM_FIELDS.SUBSCRIBER_DOB,
                              newValue ? newValue.toISOString().split('T')[0] : null
                            );
                          }}
                          slotProps={{
                            textField: {
                              error:
                                touched[FORM_FIELDS.SUBSCRIBER_DOB] &&
                                Boolean(errors[FORM_FIELDS.SUBSCRIBER_DOB]),
                              helperText:
                                touched[FORM_FIELDS.SUBSCRIBER_DOB] &&
                                errors[FORM_FIELDS.SUBSCRIBER_DOB],
                            },
                          }}
                          format="MM/dd/yyyy"
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>

                  {/* Group Number */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Group Number"
                        value={values[FORM_FIELDS.GROUP_NUMBER]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.GROUP_NUMBER, e.target.value)}
                        error={
                          touched[FORM_FIELDS.GROUP_NUMBER] &&
                          Boolean(errors[FORM_FIELDS.GROUP_NUMBER])
                        }
                        helperText={
                          touched[FORM_FIELDS.GROUP_NUMBER] && errors[FORM_FIELDS.GROUP_NUMBER]
                        }
                      />
                    </FormControl>
                  </Grid>

                  {/* Source */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Source"
                        value={values[FORM_FIELDS.SOURCE]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.SOURCE, e.target.value)}
                        error={touched[FORM_FIELDS.SOURCE] && Boolean(errors[FORM_FIELDS.SOURCE])}
                        helperText={touched[FORM_FIELDS.SOURCE] && errors[FORM_FIELDS.SOURCE]}
                      />
                    </FormControl>
                  </Grid>

                  {/* Benefits Verified By */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <TextField
                        label="Benefits Verified By"
                        value={values[FORM_FIELDS.BENEFITS_VERIFIED_BY]}
                        onChange={(e) =>
                          setFieldValue(FORM_FIELDS.BENEFITS_VERIFIED_BY, e.target.value)
                        }
                        error={
                          touched[FORM_FIELDS.BENEFITS_VERIFIED_BY] &&
                          Boolean(errors[FORM_FIELDS.BENEFITS_VERIFIED_BY])
                        }
                        helperText={
                          touched[FORM_FIELDS.BENEFITS_VERIFIED_BY] &&
                          errors[FORM_FIELDS.BENEFITS_VERIFIED_BY]
                        }
                      />
                    </FormControl>
                  </Grid>

                  {/* Verified on Date */}
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          label="Verified on Date"
                          value={
                            values[FORM_FIELDS.VERIFIED_DATE]
                              ? new Date(values[FORM_FIELDS.VERIFIED_DATE])
                              : null
                          }
                          onChange={(newValue) => {
                            setFieldValue(
                              FORM_FIELDS.VERIFIED_DATE,
                              newValue ? newValue.toISOString().split('T')[0] : null
                            );
                          }}
                          slotProps={{
                            textField: {
                              error:
                                touched[FORM_FIELDS.VERIFIED_DATE] &&
                                Boolean(errors[FORM_FIELDS.VERIFIED_DATE]),
                              helperText:
                                touched[FORM_FIELDS.VERIFIED_DATE] &&
                                errors[FORM_FIELDS.VERIFIED_DATE],
                            },
                          }}
                          format="MM/dd/yyyy"
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>

                  {/* Remarks for Office */}
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <TextField
                        label="Remarks for Office"
                        value={values[FORM_FIELDS.REMARKS]}
                        onChange={(e) => setFieldValue(FORM_FIELDS.REMARKS, e.target.value)}
                        multiline
                        rows={4}
                      />
                    </FormControl>
                  </Grid>
                  {/* Submit Button */}
                  <Grid
                    item
                    xs={12}
                    sm={3}
                    md={3}
                    lg={3}
                    xl={3}
                    sx={{
                      margin: 'auto',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => setConfirmDialog(true)}
                      disabled={isSubmitting || loading}
                    >
                      {isSubmitting || loading ? <CircularProgress size={24} /> : 'Submit'}
                    </Button>
                  </Grid>

                  {/* Confirmation Dialog */}
                  <Dialog
                    open={confirmDialog}
                    onClose={() => setConfirmDialog(false)}
                    aria-labelledby="confirm-dialog-title"
                  >
                    <DialogTitle id="confirm-dialog-title">Confirm Submission</DialogTitle>
                    <DialogContent>
                      <DialogContentText>
                        Are you sure you want to submit this HMO form?
                      </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                      <Button onClick={() => setConfirmDialog(false)}>Cancel</Button>
                      <Button
                        onClick={() => {
                          submitForm();
                          setConfirmDialog(false);
                        }}
                        variant="contained"
                        color="primary"
                      >
                        Submit
                      </Button>
                    </DialogActions>
                  </Dialog>

                  {/* Success Dialog with Download Option */}
                  <Dialog
                    open={successDialog.open}
                    onClose={() => setSuccessDialog({ open: false, ivfId: null })}
                    maxWidth="sm"
                    fullWidth
                  >
                    <Box sx={{ p: 3, textAlign: 'center' }}>
                      <CheckCircleIcon
                        sx={{
                          fontSize: 60,
                          color: 'success.main',
                          mb: 2,
                        }}
                      />
                      <Typography variant="h5" gutterBottom>
                        Hooray! You Did It! Data Saved 😃
                      </Typography>

                      <Typography variant="h6" color="primary" sx={{ my: 2 }}>
                        IVF ID: {successDialog.ivfId}
                      </Typography>

                      <Button
                        variant="contained"
                        startIcon={<DownloadIcon />}
                        onClick={() => {
                          dispatch({
                            type: HMO_FORM_ACTIONS.DOWNLOAD_PDF,
                            payload: {
                              ivfId: successDialog.ivfId,
                              onSuccess: () => {
                                // Optional: Show success message
                              },
                              onFailure: () => {
                                setSnackbar({
                                  open: true,
                                  message: 'Error downloading PDF',
                                  severity: 'error',
                                });
                              },
                            },
                          });
                        }}
                        sx={{ mt: 2, mb: 3 }}
                      >
                        Download PDF File
                      </Button>

                      <IconButton
                        onClick={() => setSuccessDialog({ open: false, ivfId: null })}
                        sx={{ position: 'absolute', right: 8, top: 8 }}
                      >
                        <CloseIcon />
                      </IconButton>
                    </Box>
                  </Dialog>
                </Grid>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default HMOForm;
