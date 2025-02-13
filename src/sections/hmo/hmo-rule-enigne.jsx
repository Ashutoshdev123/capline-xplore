/* eslint-disable unused-imports/no-unused-imports */
/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import {
  Box,
  Card,
  Grid,
  Chip,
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

export default function HmoRuleEngineView() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [patientID, setPatientID] = useState('');
  const [ivfID, setIvfID] = useState('');
  const [selectedOfficeId, setSelectedOfficeId] = useState('');

  const officeData = useSelector((state) => state.patientReducer.officeData);
  const hmoIvData = useSelector((state) => state.hmoFormReducer.hmoIvData);
  // const loading = useSelector((state) => state.hmoFormReducer.loading);
  const ruleEngineResults = useSelector((state) => state.hmoFormReducer.ruleEngineResults);
  console.log('ruleEngineResults from comp', ruleEngineResults);

  useEffect(() => {
    console.log('calling useeffect');
    if (ruleEngineResults !== null) {
      setIsLoading(false);
    }
  }, [ruleEngineResults]);

  const handleSearch = () => {
    setIsLoading(true);
    const payload = ivfID
      ? { queryParams: { id: ivfID }, cb: () => setIsLoading(false) }
      : {
          queryParams: { patientId: patientID, officeId: selectedOfficeId },
          cb: () => setIsLoading(false),
        };

    dispatch({
      type: ivfID
        ? HMO_FORM_ACTIONS.RUN_RULE_ENGINE_BY_IVF_ID
        : HMO_FORM_ACTIONS.RUN_RULE_ENGINE_BY_PT_ID,
      payload,
    });
  };

  
  return (
    <Container maxWidth="xl">
      <Card sx={{ width: '100%', margin: 'auto', p: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            HMO Rule Engine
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
                  onChange={(e) => {
                    const { value } = e.target;
                    if (!value || /^\d*$/.test(value)) {
                      setPatientID(value);
                    }
                  }}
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
                  onChange={(e) => {
                    const { value } = e.target;
                    if (!value || /^\d*$/.test(value)) {
                      setIvfID(value);
                    }
                  }}
                  onKeyUp={(e) => e.key === 'Enter' && handleSearch()}
                />
              </Grid>

              <Grid item xs={12} sm={2} md={2} lg={2} xl={2}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleSearch}
                  disabled={isLoading || (!patientID && !ivfID)}
                >
                  {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Validate IV'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
      {isLoading && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            zIndex: 9999,
          }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress size={60} />
            <Typography sx={{ mt: 2 }}>Validating...</Typography>
          </Box>
        </Box>
      )}
      {!isLoading && ruleEngineResults === null && (patientID || ivfID) && (
        <Card sx={{ mt: 2, mb: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 3 }}>
              <ErrorOutlineIcon color="action" sx={{ mr: 1, fontSize: 30 }} />
              <Typography variant="h6" color="text.secondary">
                No records found
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}
      {ruleEngineResults && (
        <Card sx={{ mt: 2, mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Validation Results
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography color="primary" variant="subtitle1">
                  Matches ({ruleEngineResults.summary.totalPassed})
                </Typography>
                {Object.entries(ruleEngineResults.passed).map(([field, message]) => (
                  <Box key={field} sx={{ display: 'flex', alignItems: 'center', my: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={field}
                        size="small"
                        sx={{
                          backgroundColor: '#e8f5e9',
                          color: '#2e7d32',
                          fontWeight: 500,
                        }}
                      />
                      <Typography>{message}</Typography>
                    </Box>
                  </Box>
                ))}
              </Grid>
              <Grid item xs={12}>
                <Typography color="error" variant="subtitle1">
                  Mismatches ({ruleEngineResults.summary.totalFailed})
                  
                </Typography>
                {Object.entries(ruleEngineResults.failed).map(([field, message]) => (
                  <Box key={field} sx={{ display: 'flex', alignItems: 'center', my: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={field}
                        size="small"
                        sx={{
                          backgroundColor: '#ffebee',
                          color: '#d32f2f',
                          fontWeight: 500,
                          borderRadius: 1,
                        }}
                      />
                      <Typography>{message}</Typography>
                    </Box>
                  </Box>
                ))}
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}
    </Container>
  );
}
