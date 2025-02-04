import { useState, useEffect } from 'react';
// import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
  Card,
  Grid,
  Paper,
  Table,
  Button,
  Select,
  MenuItem,
  TableRow,
  TextField,
  Container,
  TableHead,
  TableCell,
  TableBody,
  Typography,
  InputLabel,
  CardContent,
  FormControl,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { HMO_FORM_ACTIONS } from 'src/redux/hmo-form/actions';

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: 400,
      overflowY: 'auto',
    },
  },
  anchorOrigin: {
    vertical: 'bottom',
    horizontal: 'left',
  },
  transformOrigin: {
    vertical: 'top',
    horizontal: 'left',
  },
};

export default function HmoSearchView() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [patientID, setPatientID] = useState('');
  const [ivfID, setIvfID] = useState('');
  const [selectedOfficeId, setSelectedOfficeId] = useState('');

  const officeData = useSelector((state) => state.patientReducer.officeData);
  const hmoIvData = useSelector((state) => state.hmoFormReducer.hmoIvData);
  const loading = useSelector((state) => state.hmoFormReducer.loading);
  const hmoInsuranceDropDownData = useSelector(
    (state) => state.hmoFormReducer.hmoInsuranceDropDownData
  );

  const handlePatientClick = (iv) => {
    navigate('/hmo/hmo-form', {
      state: { formData: iv },
    });
  };
  const getInsuranceName = (insuranceId) => {
    const insurance = hmoInsuranceDropDownData?.find((ins) => ins.id === insuranceId);
    return insurance?.insuranceName || 'NA';
  };

  const handleSearch = () => {
    const payload = ivfID
      ? { queryParams: { id: ivfID } }
      : { queryParams: { patientId: patientID, officeId: selectedOfficeId } };

    dispatch({
      type: ivfID ? HMO_FORM_ACTIONS.GET_HMO_FORM : HMO_FORM_ACTIONS.GET_HMO_FORM_BY_PT_ID,
      payload,
    });
  };
  useEffect(() => {
    dispatch({ type: HMO_FORM_ACTIONS.GET_HMO_INSURANCE_DATA });
  }, [dispatch]);

  return (
    <Container maxWidth="xl">
      <Card sx={{ width: '100%', margin: 'auto', p: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            HMO IV Search
          </Typography>
          <Box component="form" noValidate autoComplete="off">
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={3} md={3} lg={3} xl={3}>
                <FormControl fullWidth>
                  <InputLabel>Office Name</InputLabel>
                  <Select
                    value={selectedOfficeId}
                    onChange={(e) => setSelectedOfficeId(e.target.value)}
                    label="Office Name"
                    MenuProps={MenuProps}
                  >
                    {officeData.map(({ id, officeName }) => (
                      <MenuItem key={id} value={id}>
                        {officeName}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={3} md={3} lg={3} xl={3}>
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

              <Grid item xs={12} sm={3} md={3} lg={3} xl={3}>
                <TextField
                  fullWidth
                  label="IVF ID"
                  variant="outlined"
                  value={ivfID}
                  onChange={(e) => setIvfID(e.target.value)}
                  onKeyUp={(e) => e.key === 'Enter' && handleSearch()}
                />
              </Grid>

              <Grid item xs={12} sm={2} md={2} lg={2} xl={2}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleSearch}
                  disabled={loading || (!patientID && !ivfID)}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Search'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Patient Name</TableCell>
              <TableCell>Patient Id</TableCell>
              <TableCell>DOB</TableCell>
              <TableCell>Employer Name</TableCell>
              <TableCell>Insurance Name</TableCell>
              {/* <TableCell>Group No</TableCell> */}
              <TableCell>IVF Date</TableCell>
              <TableCell>IVF ID</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {hmoIvData?.length > 0 ? (
              hmoIvData.map((iv) => (
                <TableRow key={iv.id}>
                  <TableCell>
                    <Button
                      color="primary"
                      onClick={() => handlePatientClick(iv)}
                      sx={{ textTransform: 'none', textAlign: 'left' }}
                    >
                      {iv?.patientName || 'NA'}
                    </Button>
                  </TableCell>
                  <TableCell>{iv?.patientId || 'NA'}</TableCell>
                  <TableCell>{iv?.patientDOB || 'NA'}</TableCell>
                  <TableCell>{iv?.employerName || 'NA'}</TableCell>
                  <TableCell>{getInsuranceName(iv?.insuranceName) || 'NA'}</TableCell>
                  <TableCell>{iv.verifiedOnDate}</TableCell>
                  <TableCell>{iv?.hmoIvfId || 'NA'}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                  <Typography variant="body1">No Records Found!</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
