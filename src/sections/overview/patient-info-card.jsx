/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable import/no-duplicates */
import { useDispatch } from 'react-redux';
/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';

import SyncIcon from '@mui/icons-material/Sync';
// MUI Icons
import PersonIcon from '@mui/icons-material/Person';
import UpdateIcon from '@mui/icons-material/Update';
import HistoryIcon from '@mui/icons-material/History';
import VerifiedIcon from '@mui/icons-material/Verified';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AppointmentIcon from '@mui/icons-material/CalendarMonth';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
// MUI Components
import {
  Box,
  Card,
  Grid,
  Chip,
  Paper,
  Table,
  Avatar,
  Button,
  Select,
  Divider,
  Tooltip,
  TableRow,
  MenuItem,
  Accordion,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  IconButton,
  InputLabel,
  CardContent,
  FormControl,
  TableContainer,
  AccordionSummary,
  AccordionDetails,
  CircularProgress,
} from '@mui/material';

import { PATIENT_ACTIONS } from '../../redux/patient/action';

const InfoItem = ({ label, value, emphasized = false, comparison }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value || '');
      setIsCopied(true);
      setShowTooltip(true);
      setTimeout(() => {
        setIsCopied(false);
        setShowTooltip(false);
      }, 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Box sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
      <Box sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
          <Typography variant="caption" color="text.secondary">
            {label}
          </Typography>
          {comparison && (
            <Box sx={{ ml: 1 }}>
              {comparison.isEqual ? (
                <Chip
                  size="small"
                  icon={<VerifiedIcon sx={{ fontSize: '1rem' }} />}
                  label="Verified"
                  color="success"
                  sx={{ height: 20, '& .MuiChip-label': { px: 1, fontSize: '0.7rem' } }}
                />
              ) : (
                <Chip
                  size="small"
                  icon={<UpdateIcon sx={{ fontSize: '1rem' }} />}
                  label="Updated"
                  color="warning"
                  sx={{ height: 20, '& .MuiChip-label': { px: 1, fontSize: '0.7rem' } }}
                />
              )}
            </Box>
          )}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
          <Typography
            variant={emphasized ? 'subtitle1' : 'body2'}
            sx={{
              fontWeight: emphasized ? 600 : 400,
              color: emphasized ? 'primary.main' : 'text.primary',
            }}
          >
            {value || 'N/A'}
          </Typography>
        </Box>
      </Box>
      <Tooltip
        open={showTooltip}
        title={isCopied ? 'Copied!' : 'Copy to clipboard'}
        placement="top"
        arrow
      >
        <IconButton
          size="small"
          onClick={handleCopy}
          sx={{
            ml: 1,
            color: isCopied ? 'success.main' : 'action.active',
            '&:hover': {
              backgroundColor: isCopied ? 'success.light' : 'action.hover',
            },
          }}
        >
          {isCopied ? <CheckCircleIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
        </IconButton>
      </Tooltip>
    </Box>
  );
};

const AccordionHeader = ({ icon: Icon, title, count }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
    <Icon sx={{ mr: 2, color: 'primary.main' }} />
    <Typography variant="subtitle1" sx={{ fontWeight: 600, flexGrow: 1 }}>
      {title}
    </Typography>
    {count && (
      <Typography variant="caption" color="text.secondary">
        {count} items
      </Typography>
    )}
  </Box>
);

const PatientInfoCard = ({ patientData, appointments = [], treatmentPlan = [] }) => {
  const dispatch = useDispatch();
  const [expanded, setExpanded] = useState(['personal']);
  const [isValidating, setIsValidating] = useState(false);
  const [esData, setEsData] = useState(null);
  const [previousEsData, setPreviousEsData] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    setEsData(null);
    setPreviousEsData(null);
    setLastUpdated(null);

    const patientId = patientData?.patientID;
    if (patientId) {
      const storedData = localStorage.getItem(`es_data_${patientId}`);
      const storedTimestamp = localStorage.getItem(`es_updated_${patientId}`);

      if (storedData) {
        try {
          setPreviousEsData(JSON.parse(storedData));
          if (storedTimestamp) {
            setLastUpdated(new Date(parseInt(storedTimestamp, 10)));
          }
        } catch (err) {
          console.error('Error parsing stored ES data:', err);
        }
      }
    }
  }, [patientData?.patientID]);

  const handleAccordionChange = (panel) => (_, isExpandedValue) => {
    setExpanded((prev) =>
      isExpandedValue ? [...prev, panel] : prev.filter((item) => item !== panel)
    );
  };

  const compareData = (current, previous, field) => {
    if (!previous) return { isEqual: true };

    const currentValue = current?.[field] ?? null;
    const previousValue = previous?.[field] ?? null;
    const isCurrentEmpty =
      currentValue === null ||
      currentValue === undefined ||
      currentValue === '' ||
      currentValue === '-NO-DATA-';
    const isPreviousEmpty =
      previousValue === null ||
      previousValue === undefined ||
      previousValue === '' ||
      previousValue === '-NO-DATA-';

    if (isCurrentEmpty && isPreviousEmpty) {
      return { isEqual: true, currentValue, previousValue };
    }
    if (isCurrentEmpty !== isPreviousEmpty) {
      return { isEqual: false, currentValue, previousValue };
    }
    return { isEqual: currentValue === previousValue, currentValue, previousValue };
  };

  function formatLastUpdated(date) {
    if (!date) return 'Never';

    const options = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };

    return date.toLocaleDateString('en-US', options);
  }

  const isExpanded = (key) => expanded.includes(key);

  const handleEsValidation = () => {
    setIsValidating(true);
    const onSuccess = (response) => {
      if (esData) {
        const patientId = patientData?.patientID;
        if (patientId) {
          localStorage.setItem(`es_data_${patientId}`, JSON.stringify(esData));
          const timestamp = Date.now();
          localStorage.setItem(`es_updated_${patientId}`, timestamp.toString());
          setPreviousEsData(esData);
          setLastUpdated(new Date(timestamp));
        }
      }
      setEsData(response);
      setIsValidating(false);
    };
    dispatch({
      type: PATIENT_ACTIONS.GET_PATIENT_DATA,
      payload: {
        onSuccess,
        onError: () => {
          setIsValidating(false);
        },
        queryParams: {
          patientId: patientData.patientID,
          officeName: patientData.office.officeName,
          source: 'es',
        },
      },
    });
  };

  function getFullAddress(data) {
    const parts = [data.address1, data.address2, data.city, data.state, data.zip].filter(Boolean);
    return parts.join(', ');
  }

  function getInitials(name) {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }

  const sections = {
    personal: [
      { label: 'Patient ID', key: 'patientID', emphasized: true },
      { label: 'Date of Birth', key: 'patientDOB' },
      { label: 'Age', key: 'patientAge' },
      { label: 'SSN', key: 'ssn' },
      { label: 'Home Phone', key: 'homePhone' },
      { label: 'Work Phone', key: 'workPhone' },
      { label: 'Mobile Phone', key: 'cellularPhone' },
      { label: 'Full Address', value: getFullAddress(patientData) },
    ],
    primaryInsurance: [
      { label: 'Subscriber Name', key: 'subscirberName', emphasized: true },
      { label: 'Subscriber ID', key: 'primarySubscriberPatientId' },
      { label: 'Subscriber D.O.B', key: 'primarySubscriberPatientDob' },
      { label: 'Member ID', key: 'primMemberID' },
      { label: 'Insurance Name', key: 'primaryInsuranceName' },
      { label: 'Employer', key: 'primaryEmployer' },
      { label: 'Benefits Remaining', key: 'primaryBenefitsRemaining' },
      { label: 'Remaining Deductible', key: 'primaryRemainingDeductible' },
      { label: 'Patient is Subscriber', key: 'primarySubscriberPatientStatus' },
    ],
    secondaryInsurance: [
      { label: 'Member ID', key: 'secMemberID', emphasized: true },
      { label: 'Insurance Name', key: 'secondaryInsuranceName' },
      { label: 'Employer', key: 'secondaryEmployer' },
      { label: 'Benefits Remaining', key: 'secondryBenefitsRemaining' },
      { label: 'Remaining Deductible', key: 'secondryRemainingDeductible' },
    ],
  };

  return (
    <Card
      sx={{
        width: '100%',
        margin: 'auto',
        mt: 2,
        boxShadow: '0 0 24px rgba(0,0,0,0.1)',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header with Avatar */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: 'primary.main',
                  fontSize: '1.5rem',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
              >
                {getInitials(patientData.patientName)}
              </Avatar>
            </Grid>
            <Grid item xs>
              <Typography variant="h5" component="div" sx={{ fontWeight: 600 }}>
                {patientData.patientName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Patient ID: {patientData.patientID}
              </Typography>
              {lastUpdated && (
                <Typography
                  variant="caption"
                  sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}
                >
                  <HistoryIcon fontSize="inherit" sx={{ mr: 0.5 }} />
                  Last Sync: {formatLastUpdated(lastUpdated)}
                </Typography>
              )}
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleEsValidation}
                disabled={isValidating}
                startIcon={isValidating ? <CircularProgress size={20} /> : <SyncIcon />}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  '&:hover': {
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  },
                }}
              >
                {previousEsData ? 'Update ES Data' : 'Fetch ES Data'}
              </Button>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Accordions */}
        <Box sx={{ mt: 2 }}>
          {/* Personal Information Accordion */}
          <Accordion
            expanded={isExpanded('personal')}
            onChange={handleAccordionChange('personal')}
            sx={{
              '&:before': { display: 'none' },
              boxShadow: 'none',
              '&:not(:last-child)': { mb: 2 },
              '&.Mui-expanded': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: '#f8f9fa',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <AccordionHeader
                icon={PersonIcon}
                title="Personal Information"
                count={sections.personal.length}
              />
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={4}>
                {sections.personal.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.key || item.label}>
                    <InfoItem
                      label={item.label}
                      value={item.key ? patientData[item.key] : item.value}
                      emphasized={item.emphasized}
                      comparison={
                        esData && previousEsData
                          ? compareData(esData, previousEsData, item.key)
                          : null
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            </AccordionDetails>
          </Accordion>

          {/* Primary Insurance Accordion */}
          <Accordion
            expanded={isExpanded('primary')}
            onChange={handleAccordionChange('primary')}
            sx={{
              '&:before': { display: 'none' },
              boxShadow: 'none',
              '&:not(:last-child)': { mb: 2 },
              '&.Mui-expanded': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: '#f8f9fa',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <AccordionHeader
                icon={HealthAndSafetyIcon}
                title="Primary Insurance"
                count={sections.primaryInsurance.length}
              />
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={4}>
                {sections.primaryInsurance.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.key}>
                    <InfoItem
                      label={item.label}
                      value={patientData[item.key]}
                      emphasized={item.emphasized}
                      comparison={
                        esData && previousEsData
                          ? compareData(esData, previousEsData, item.key)
                          : null
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            </AccordionDetails>
          </Accordion>

          {/* Secondary Insurance Accordion */}
          <Accordion
            expanded={isExpanded('secondary')}
            onChange={handleAccordionChange('secondary')}
            sx={{
              '&:before': { display: 'none' },
              boxShadow: 'none',
              '&.Mui-expanded': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: '#f8f9fa',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <AccordionHeader
                icon={LocalHospitalIcon}
                title="Secondary Insurance"
                count={sections.secondaryInsurance.length}
              />
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={4}>
                {sections.secondaryInsurance.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.key}>
                    <InfoItem
                      label={item.label}
                      value={patientData[item.key]}
                      emphasized={item.emphasized}
                      comparison={
                        esData && previousEsData
                          ? compareData(esData, previousEsData, item.key)
                          : null
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            </AccordionDetails>
          </Accordion>

          {/* Secondary Insurance Accordion */}
          <Accordion
            expanded={isExpanded('appointment')}
            onChange={handleAccordionChange('appointment')}
            sx={{
              '&:before': { display: 'none' },
              boxShadow: 'none',
              '&.Mui-expanded': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: '#f8f9fa',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <AccordionHeader
                icon={AppointmentIcon}
                title="Appointment Details"
                count={appointments.length || 0}
              />
            </AccordionSummary>
            <AccordionDetails>
              <Grid item xs={12}>
                <InsuranceHistoryTable data={appointments} />
              </Grid>
            </AccordionDetails>
          </Accordion>

          {/* Treatment Plan */}
          <Accordion
            expanded={isExpanded('treatmentplan')}
            onChange={handleAccordionChange('treatmentplan')}
            sx={{
              '&:before': { display: 'none' },
              boxShadow: 'none',
              '&.Mui-expanded': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: '#f8f9fa',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <AccordionHeader
                icon={MedicalServicesIcon}
                title="Treatment Plan Details"
                count={treatmentPlan.length || 0}
              />
            </AccordionSummary>
            <AccordionDetails>
              <Grid item xs={12}>
                <TreatmentPlanTable data={treatmentPlan} />
              </Grid>
            </AccordionDetails>
          </Accordion>
        </Box>
      </CardContent>
    </Card>
  );
};

// eslint-disable-next-line no-unused-vars
const InsuranceHistoryTable = ({ data }) => {
  const [expandedRows, setExpandedRows] = useState({});

  const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
  };

  const toggleRowExpansion = (index) => {
    setExpandedRows((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12; // Convert 0 to 12 for midnight
    return `${formattedHours}:${minutes.toString().padStart(2, '0')} ${period}`;
  };

  const formatDate = (date) => {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    const [year, month, day] = date.split('-').map(Number);
    const formattedDate = `${day} ${months[month - 1]} ${year}`;
    return formattedDate;
  };

  return (
    <TableContainer component={Paper} className="mt-4 shadow-sm">
      <Table className="min-w-full">
        <TableHead>
          <TableRow className="bg-gray-50">
            <TableCell className="font-semibold">Date of Service</TableCell>
            <TableCell className="font-semibold">Time of Service</TableCell>
            <TableCell className="font-semibold">Chair</TableCell>
            <TableCell className="font-semibold">Plan Type</TableCell>
            <TableCell className="font-semibold">Status</TableCell>
            <TableCell className="font-semibold max-w-md">Notes</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => (
            <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <TableCell>{formatDate(row.dos)}</TableCell>
              <TableCell>{formatTime(row.time)}</TableCell>
              <TableCell>{row.chair}</TableCell>
              <TableCell>{row.planType}</TableCell>
              <TableCell>
                <Chip
                  label={row.status}
                  size="small"
                  variant="outlined"
                  sx={{
                    backgroundColor: row.status === 'confirmed' ? '#dbffd9' : '#ffdddd',
                    borderColor: row.status === 'confirmed' ? 'green' : 'red',
                    color: row.status === 'confirmed' ? 'green' : 'red',
                    borderRadius: '5px',
                  }}
                />
              </TableCell>
              <TableCell className="max-w-md">
                <div style={{ cursor: 'pointer' }} onClick={() => toggleRowExpansion(index)}>
                  {expandedRows[index] ? (
                    <div className="whitespace-pre-line">{row.notes}</div>
                  ) : (
                    <Tooltip title="Click to show more" arrow>
                      <div className="whitespace-pre-line">{truncateText(row.notes)}</div>
                    </Tooltip>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

// const TreatmentPlanTable = ({ data }) => {
//   const [expandedRows, setExpandedRows] = useState({});

//   const truncateText = (text, maxLength = 50) => {
//     if (text.length <= maxLength) return text;
//     return `${text.slice(0, maxLength)}...`;
//   };

//   const toggleRowExpansion = (index) => {
//     setExpandedRows((prev) => ({
//       ...prev,
//       [index]: !prev[index],
//     }));
//   };

//   const formatDate = (date) => {
//     const months = [
//       'Jan',
//       'Feb',
//       'Mar',
//       'Apr',
//       'May',
//       'Jun',
//       'Jul',
//       'Aug',
//       'Sep',
//       'Oct',
//       'Nov',
//       'Dec',
//     ];

//     const [year, month, day] = date.split('-').map(Number);
//     const formattedDate = `${day} ${months[month - 1]} ${year}`;
//     return formattedDate;
//   };

//   return (
//     <TableContainer component={Paper} className="mt-4 shadow-sm">
//       <Table className="min-w-full">
//         <TableHead>
//           <TableRow className="bg-gray-50">
//             <TableCell className="font-semibold">Service Code</TableCell>
//             <TableCell className="font-semibold">date of treatment plan</TableCell>
//             <TableCell className="font-semibold">Description</TableCell>
//             <TableCell className="font-semibold">Tooth No.</TableCell>
//             <TableCell className="font-semibold">Status</TableCell>
//             <TableCell className="font-semibold">Fee</TableCell>
//             <TableCell className="font-semibold"> Est Primary</TableCell>
//             <TableCell className="font-semibold"> Est Secondary</TableCell>
//             <TableCell className="font-semibold max-w-md">Appointment Date</TableCell>
//             <TableCell className="font-semibold max-w-md">Out Of Pocket</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {data.map((row, index) => (
//             <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
//               <TableCell>{row.serviceCode}</TableCell>
//               <TableCell>{formatDate(row.datePlanned)}</TableCell>
//               <TableCell className="max-w-md">
//                 <div style={{ cursor: 'pointer' }} onClick={() => toggleRowExpansion(index)}>
//                   {expandedRows[index] ? (
//                     <div className="whitespace-pre-line">{row?.description}</div>
//                   ) : (
//                     <Tooltip title="Click to show more" arrow>
//                       <div className="whitespace-pre-line">{truncateText(row?.description)}</div>
//                     </Tooltip>
//                   )}
//                 </div>
//               </TableCell>
//               <TableCell>{row.tooth || '-'}</TableCell>
//               <TableCell>{row.status}</TableCell>
//               <TableCell>{row.fee}</TableCell>
//               <TableCell>{row.estimatedPrimary}</TableCell>
//               <TableCell>{row.estimatedSecondary}</TableCell>
//               <TableCell>{formatDate(row.treatmentPlan)}</TableCell>
//               <TableCell>{row.outOfPocket}</TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </TableContainer>
//   );
// };

const TreatmentPlanTable = ({ data }) => {
  const [expandedRows, setExpandedRows] = useState({});
  const [filteredData, setFilteredData] = useState([]);
  const [dateFilter, setDateFilter] = useState('all');
  const [availableDates, setAvailableDates] = useState([]);

  useEffect(() => {
    if (data && data.length) {
      setFilteredData(data);

      // Extract unique dates for filter dropdown
      const uniqueDates = [...new Set(data.map((item) => item.datePlanned))].sort();
      setAvailableDates(uniqueDates);
    }
  }, [data]);

  const truncateText = (text, maxLength = 50) => {
    if (!text) return '-';
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
  };

  const toggleRowExpansion = (index) => {
    setExpandedRows((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const formatDate = (date) => {
    if (!date) return '-';

    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    const [year, month, day] = date.split('-').map(Number);
    const formattedDate = `${day} ${months[month - 1]} ${year}`;
    return formattedDate;
  };

  const handleDateFilterChange = (event) => {
    const selectedDate = event.target.value;
    setDateFilter(selectedDate);

    if (selectedDate === 'all') {
      setFilteredData(data);
    } else {
      setFilteredData(data.filter((row) => row.datePlanned === selectedDate));
    }
  };

  return (
    <>
      <Box sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
        <FormControl size="small" sx={{ minWidth: 200, mr: 2 }}>
          <InputLabel id="date-filter-label">Filter by Treatment Plan Date</InputLabel>
          <Select
            labelId="date-filter-label"
            id="date-filter"
            value={dateFilter}
            label="Filter by Treatment Plan Date"
            onChange={handleDateFilterChange}
          >
            <MenuItem value="all">All Dates</MenuItem>
            {availableDates.map((date) => (
              <MenuItem key={date} value={date}>
                {formatDate(date)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {dateFilter !== 'all' && (
          <Chip
            label={`Showing ${filteredData.length} treatments`}
            variant="outlined"
            color="primary"
            onDelete={() => {
              setDateFilter('all');
              setFilteredData(data);
            }}
          />
        )}
      </Box>

      <TableContainer component={Paper} className="mt-4 shadow-sm">
        <Table className="min-w-full">
          <TableHead>
            <TableRow className="bg-gray-50">
              <TableCell className="font-semibold">Service Code</TableCell>
              <TableCell className="font-semibold">Date of Treatment Plan</TableCell>
              <TableCell className="font-semibold">Description</TableCell>
              <TableCell className="font-semibold">Tooth No.</TableCell>
              <TableCell className="font-semibold">Status</TableCell>
              <TableCell className="font-semibold">Fee</TableCell>
              <TableCell className="font-semibold">Est Primary</TableCell>
              <TableCell className="font-semibold">Est Secondary</TableCell>
              <TableCell className="font-semibold max-w-md">Appointment Date</TableCell>
              <TableCell className="font-semibold max-w-md">Out Of Pocket</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData.map((row, index) => (
              <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <TableCell>{row.serviceCode}</TableCell>
                <TableCell>{formatDate(row.datePlanned)}</TableCell>
                <TableCell className="max-w-md">
                  <div style={{ cursor: 'pointer' }} onClick={() => toggleRowExpansion(index)}>
                    {expandedRows[index] ? (
                      <div className="whitespace-pre-line">{row?.description}</div>
                    ) : (
                      <Tooltip title="Click to show more" arrow>
                        <div className="whitespace-pre-line">{truncateText(row?.description)}</div>
                      </Tooltip>
                    )}
                  </div>
                </TableCell>
                <TableCell>{row.tooth || '-'}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.fee}</TableCell>
                <TableCell>{row.estimatedPrimary}</TableCell>
                <TableCell>{row.estimatedSecondary}</TableCell>
                <TableCell>{formatDate(row.treatmentPlan)}</TableCell>
                <TableCell>{row.outOfPocket}</TableCell>
              </TableRow>
            ))}
            {filteredData.length === 0 && (
              <TableRow>
                <TableCell colSpan={10} align="center" sx={{ py: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    No treatment plans found for the selected date.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default PatientInfoCard;
