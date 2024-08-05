/* eslint-disable no-unused-vars */
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// import SearchIcon from '@mui/icons-material/Search';
import { Box, Card, Grid, Button, Select, MenuItem, TextField, Container, Typography, InputLabel, CardContent, FormControl } from '@mui/material';

import { OFFICE_NAMES } from 'src/constants';
import { PATIENT_ACTIONS } from 'src/redux/patient/action';

import PatientInfoCard from '../patient-info-card';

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
  const dispatch = useDispatch();
  const {patientData} = useSelector((reducer) => reducer.patientReducer);

  console.log("### P:",patientData)

  const handleSearch = () => {
    // Implement your search logic here
    console.log('Searching for Patient ID:', patientID, 'Office:', officeName);
    dispatch({
      type: PATIENT_ACTIONS.GET_PATIENT_DATA,
      payload: {
        queryParams: {
          patientID,
          officeName,
        },
      },
    });
  };

  const handleOfficeChange = (event) => {
    setOfficeName(event.target.value);
  };

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" sx={{ mb: 5 }}>
        Hi, Welcome back 👋
      </Typography>

      <Card sx={{ width: "100%", margin: 'auto',p: 2 }}>
        <CardContent>
          <Typography variant="h5" component="div" gutterBottom>
            Patient Details Search
          </Typography>
          <Box component="form" noValidate autoComplete="off" >
            <Grid container spacing={2} alignItems="center">
              <Grid  item xs={12} sm={6} md={4} xl={4} >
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
                />
              </Grid>

              <Grid item xs={12} sm={4} sx={{display: 'flex', justifyContent: 'center',alignItems : 'center'}}>
                <Button
                  disabled={!patientID || !officeName}
                  fullWidth
                  variant="contained"
                  // startIcon={<SearchIcon />}
                  onClick={handleSearch}
                >
                  Search
                </Button>
              </Grid>
            </Grid>
          </Box>
          {patientData && <PatientInfoCard patientData={patientData} />}
        </CardContent>
      </Card>
    </Container>
  );
}
