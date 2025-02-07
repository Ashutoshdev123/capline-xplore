/* eslint-disable import/no-unresolved */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// import SearchIcon from '@mui/icons-material/Search';
import {
  Box,
  Card,
  Grid,
  Button,
  Select,
  Divider,
  MenuItem,
  TextField,
  Container,
  Typography,
  InputLabel,
  CardContent,
  FormControl,
  CircularProgress,
} from '@mui/material';

import { PATIENT_ACTIONS } from 'src/redux/patient/action';

import PatientInfoCard from '../patient-info-card';
import PatientSearchBar from '../patient-search-bar';
import { getGreetingMessage } from '../../../utility';
import AnimatedGreeting from '../animation-typography';
import PatientInfoCardSkeleton from '../patient-info-skletion';

// ----------------------------------------------------------------------

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: 400, // Fixed height for the dropdown menu
      overflowY: 'auto', // Ensure scrolling if content exceeds height
    },
  },
  getContentAnchorEl: null, // Ensure dropdown opens below the select input
  anchorOrigin: {
    vertical: 'bottom',
    horizontal: 'left',
  },
  transformOrigin: {
    vertical: 'top',
    horizontal: 'left',
  },
};

export default function AppView() {
  const dispatch = useDispatch();

  const [patientID, setPatientID] = useState('');
  const [selectedOfficeDetails, setSelectedOfficeDetails] = useState(null);
  const [officeArr, setOfficeArr] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [localPatientData, setLocalPatientData] = useState(null);
  const [localUserDetails, setLocalUserDetails] = useState(null);

  const { patientData } = useSelector((reducer) => reducer.patientReducer);
  const { userDetails } = useSelector((reducer) => reducer.authReducer);
  const { officeData, appointments, treatmentPlan } = useSelector(
    (reducer) => reducer.patientReducer
  );

  const firstName = localUserDetails?.name?.split(' ')[0];
  const displayName = `${getGreetingMessage()}! ${firstName || ''} `;

  const loadData = () => {
    dispatch({
      type: PATIENT_ACTIONS.GET_OFFICES,
      payload: {
        queryParams: {},
      },
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    setOfficeArr(officeData);
  }, [officeData]);

  useEffect(() => {
    if (userDetails) {
      setLocalUserDetails(userDetails);
    }
  }, [userDetails]);

  const getAppointmentDetails = async (patientId, officeName) => {
    dispatch({
      type: PATIENT_ACTIONS.GET_APPOINTMENT_DETAILS,
      payload: {
        queryParams: {
          patientId,
          officeName,
        },
      },
    });
  };

  const getTreatmentPlanDetails = async (patientId, officeName) => {
    dispatch({
      type: PATIENT_ACTIONS.GET_TREATMENTPLAN_DETAILS,
      payload: {
        queryParams: {
          patientId,
          officeName,
        },
      },
    });
  };

  const getPatientData = async () => {
    setIsLoading(true);
    const onSuccess = (response) => {
      setLocalPatientData(response);
      setIsLoading(false);
    };
    dispatch({
      type: PATIENT_ACTIONS.GET_PATIENT_DATA,
      payload: {
        onSuccess,
        onError: () => {
          setIsLoading(false);
        },
        queryParams: {
          patientId: patientID,
          officeName: selectedOfficeDetails?.officeName,
        },
      },
    });
  };

  const handleSearch = () => {
    getPatientData();
    getAppointmentDetails(patientID, selectedOfficeDetails?.officeName);
    getTreatmentPlanDetails(patientID, selectedOfficeDetails?.officeName);
  };

  useEffect(() => {
    setIsLoading(false);
    setLocalPatientData(patientData);
  }, [patientData]);

  const handleOfficeChange = (event) => {
    let tempSelectedOfficeDetails = null;
    if (event.target.value) {
      tempSelectedOfficeDetails = officeArr.find((office) => office.id === event.target.value);
      setSelectedOfficeDetails(tempSelectedOfficeDetails);
    }
  };

  const handlePatientSelect = (selectedPatient, searchQuery) => {
    getAppointmentDetails(selectedPatient.patientID, selectedPatient.office.officeName);
    getTreatmentPlanDetails(selectedPatient.patientID, selectedPatient.office.officeName);
    setLocalPatientData(selectedPatient);
    dispatch({
      type: PATIENT_ACTIONS.PATIENT_ACCESS_LOG,
      payload: {
        patientId: selectedPatient.patientID,
        officeId: selectedPatient.office.id,
        searchQuery,
      },
    });
  };

  return (
    <Container maxWidth="xl">
      <AnimatedGreeting displayName={displayName} />
      <Divider />

      <Card sx={{ width: '100%', margin: 'auto', p: 2 }}>
        <CardContent>
          <Typography variant="h5" component="div" gutterBottom>
            Patient Details Search
          </Typography>
          <Box component="form" noValidate autoComplete="off">
            <Grid container spacing={1} alignItems="center">
              <Grid item xs={12} sm={3} md={3} lg={3} xl={3}>
                <FormControl fullWidth>
                  <InputLabel>Office Name</InputLabel>
                  <Select
                    value={selectedOfficeDetails?.id || ''}
                    onChange={handleOfficeChange}
                    label="Insurance Name"
                    sx={{ maxHeight: '40%' }}
                    MenuProps={MenuProps}
                  >
                    {officeArr.map(({ id, officeName }) => (
                      <MenuItem key={id} value={id}>
                        {officeName}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={2} md={2} lg={2} xl={2}>
                <TextField
                  fullWidth
                  label="Patient ID"
                  variant="outlined"
                  value={patientID}
                  onChange={(e) => setPatientID(e.target.value)}
                  onKeyUp={(e) => e.key === 'Enter' && handleSearch()}
                />
              </Grid>
              <Grid
                item
                xs={1}
                sm={1}
                md={1}
                lg={1}
                xl={1}
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Typography>OR</Typography>
              </Grid>
              <Grid item xs={12} sm={5} md={5} lg={5} xl={5}>
                <PatientSearchBar
                  officeId={selectedOfficeDetails?.id}
                  onPatientSelect={handlePatientSelect}
                />
              </Grid>

              <Grid
                item
                xs={12}
                sm={1}
                md={1}
                lg={1}
                xl={1}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
              >
                <Button
                  disabled={!patientID || !selectedOfficeDetails?.id || isLoading}
                  fullWidth
                  variant="contained"
                  onClick={handleSearch}
                  size="large"
                >
                  {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Search'}
                </Button>
              </Grid>
            </Grid>
          </Box>
          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <PatientInfoCardSkeleton />
            </Box>
          ) : localPatientData && Object.keys(localPatientData).length > 0 ? (
            <PatientInfoCard
              appointments={appointments || []}
              patientData={localPatientData}
              treatmentPlan={treatmentPlan || []}
            />
          ) : localPatientData && Object.keys(localPatientData).length === 0 ? (
            <Typography variant="body1" sx={{ mt: 2, textAlign: 'center' }}>
              Patient Details not found
            </Typography>
          ) : null}
        </CardContent>
      </Card>
    </Container>
  );
}
