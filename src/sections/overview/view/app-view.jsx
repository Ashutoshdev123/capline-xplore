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
  MenuItem,
  TextField,
  Container,
  Typography,
  InputLabel,
  CardContent,
  FormControl,
  CircularProgress,
} from '@mui/material';

import { OFFICE_NAMES } from 'src/constants';
import { PATIENT_ACTIONS } from 'src/redux/patient/action';

import PatientInfoCard from '../patient-info-card';
import { getGreetingMessage } from '../../../utility';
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
  const [patientID, setPatientID] = useState('');
  const [officeName, setOfficeName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [localPatientData, setLocalPatientData] = useState(null);
  const [localUserDetails, setLocalUserDetails] = useState(null);
  const dispatch = useDispatch();
  const { patientData } = useSelector((reducer) => reducer.patientReducer);
  const { userDetails } = useSelector((reducer) => reducer.authReducer);
  const firstName = localUserDetails?.name?.split(' ')[0];
  const displayName = `${getGreetingMessage()}! ${firstName || ''} `;

  useEffect(() => {
    if (userDetails) {
      setLocalUserDetails(userDetails);
    }
  }, [userDetails]);

  const handleSearch = () => {
    setIsLoading(true);
    dispatch({
      type: PATIENT_ACTIONS.GET_PATIENT_DATA,
      payload: {
        queryParams: {
          patientId: patientID,
          officeName,
        },
      },
    });
  };

  useEffect(() => {
    console.log('### isLoading: ', isLoading);
  }, [isLoading]);

  useEffect(() => {
    setIsLoading(false);
    setLocalPatientData(patientData);
  }, [patientData]);

  const handleOfficeChange = (event) => {
    setOfficeName(event.target.value);
  };

  return (
    <Container maxWidth="xl">
      <Typography
        variant="h3"
        sx={{ fontFamily: 'Tinos', fontWeight: 500, mb: 5, color: '#454F5B' }}
      >
        {displayName}
      </Typography>

      <Card sx={{ width: '100%', margin: 'auto', p: 2 }}>
        <CardContent>
          <Typography variant="h5" component="div" gutterBottom>
            Patient Details Search
          </Typography>
          <Box component="form" noValidate autoComplete="off">
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={6} md={4} xl={4}>
                <FormControl fullWidth>
                  <InputLabel>Office Name</InputLabel>
                  <Select
                    value={officeName}
                    onChange={handleOfficeChange}
                    label="Insurance Name"
                    sx={{ maxHeight: '40%' }}
                    MenuProps={MenuProps}
                  >
                    {OFFICE_NAMES.map((val, idx) => (
                      <MenuItem key={`ins-${val}-${idx}`} value={val}>
                        {val}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4}>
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
                xs={12}
                sm={2}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
              >
                <Button
                  disabled={!patientID || !officeName || isLoading}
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
            <PatientInfoCard patientData={localPatientData} />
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
