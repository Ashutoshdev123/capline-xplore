/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable arrow-body-style */
/* eslint-disable react/prop-types */
import debounce from 'lodash/debounce';
import { useDispatch, useSelector } from 'react-redux';
import React, { useState, useEffect, useCallback } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import { TextField, IconButton, Autocomplete, CircularProgress } from '@mui/material';

import { PATIENT_ACTIONS } from 'src/redux/patient/action';

const PatientSearchBar = ({ officeId, onPatientSelect }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);

  // Get patients data from Redux store
  const { data: patientsByName } = useSelector((reducer) => reducer.patientReducer);
  console.log('Duplicate Patient Name Count:', patientsByName);

  useEffect(() => {
    if (patientsByName) {
      console.log("Raw Data from API:", patientsByName);

      const uniqueOptions = patientsByName.reduce((acc, current) => {
        const key = `${current.primarySubscriberPatientId}-${current.office?.id || 'no-office'}-${current.patientID}`;
        
        const isDuplicate = acc.some(
          (item) => `${item.primarySubscriberPatientId}-${item.office?.id || 'no-office'}` === key
        );
      
        if (!isDuplicate) {
          acc.push(current);
        } else {
          console.log("Removed duplicate:", current);
        }
      
        return acc;
      }, []);

      setOptions(uniqueOptions);
      setLoading(false);
    }

  }, [patientsByName]);


  useEffect(() => {
    return () => {
      dispatch({
        type: PATIENT_ACTIONS.CLEAR_PATIENT_SEARCH_DATA,
      });
    };
  }, [dispatch]);

  const searchPatients = useCallback(
    debounce((searchQuery) => {
      if (searchQuery.length >= 3) {
        setLoading(true);
        const queryParams = {
          query: searchQuery,
          ...(officeId && { officeId }),
        };

        dispatch({
          type: PATIENT_ACTIONS.GET_PATIENT_DATA_BY_NAME,
          payload: { queryParams },
        });
      } else {
        setOptions([]);
      }
    }, 300),
    [dispatch, officeId]
  );

  const handleInputChange = (event, newInputValue) => {
    setInputValue(newInputValue);
    // Allow immediate search for phone numbers (if it contains only numbers)
    const isNumeric = /^\d+$/.test(newInputValue.replace(/\D/g, ''));
    if (isNumeric && newInputValue.replace(/\D/g, '').length >= 3) {
      setLoading(true);
      searchPatients(newInputValue);
    } else if (newInputValue.length >= 3) {
      setLoading(true);
      searchPatients(newInputValue);
    } else {
      setOptions([]);
    }
  };

  const handleOptionSelect = (event, option) => {
    if (option && onPatientSelect) {
      setSelectedOption(option);
      onPatientSelect(option, inputValue);
      setOptions([]);
    }
  };

  const handleClose = () => {
    setOpen(false);
    if (!selectedOption) {
      setOptions([]);
      setInputValue('');
      dispatch({
        type: PATIENT_ACTIONS.CLEAR_PATIENT_SEARCH_DATA,
      });
    }
  };

  const handleClearInput = (event) => {
    event?.stopPropagation();
    setInputValue('');
    setOptions([]);
    setSelectedOption(null);
    dispatch({
      type: PATIENT_ACTIONS.CLEAR_PATIENT_SEARCH_DATA,
    });
    onPatientSelect(null);
  };

  return (
    <Autocomplete
      id="patient-search-autocomplete"
      sx={{
        width: '100%',
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
          '&:hover': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#1976d2',
            },
          },
        },
        '& .MuiAutocomplete-listbox': {
          '& .MuiAutocomplete-option': {
            '&:hover': {
              backgroundColor: '#f5f5f5',
            },
            '&[aria-selected="true"]': {
              backgroundColor: '#e3f2fd',
            },
          },
        },
      }}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={handleClose}
      inputValue={inputValue}
      onInputChange={handleInputChange}
      onChange={handleOptionSelect}
      options={options}
      loading={loading}
      value={selectedOption}
      getOptionLabel={(option) => {
        if (!option) return '';
        const phone = option.cellularPhone ? ` (${option.cellularPhone})` : '';
        return `${option.patientName}${phone}`;
      }}
      isOptionEqualToValue={(option, value) =>
        `${option.primarySubscriberPatientId}-${option.office?.id || 'no-office'}` ===
        `${value.primarySubscriberPatientId}-${value.office?.id || 'no-office'}`
      }
      noOptionsText={inputValue.length < 3 ? 'Type 3 or more characters...' : 'No patients found'}
      ListboxProps={{
        sx: {
          maxHeight: '300px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          '& .MuiAutocomplete-option': {
            borderBottom: '1px solid #f0f0f0',
            '&:last-child': {
              borderBottom: 'none',
            },
          },
        },
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Search Patients by Name or Phone"
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                {inputValue && (
                  <IconButton
                    onClick={handleClearInput}
                    size="small"
                    sx={{
                      position: 'absolute',
                      right: '15px',
                      '&:hover': {
                        backgroundColor: 'rgba(0, 0, 0, 0.04)',
                      },
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            ),
          }}
        />
      )}
      renderOption={(props, option) => {
        const uniqueKey = `${option.primarySubscriberPatientId}-${option.office?.id || 'no-office'}`;
        return (
          <li {...props} key={uniqueKey}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '12px',
                width: '100%',
              }}
            >
              <div
                style={{
                  fontWeight: 500,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{ color: '#1976d2' }}>
                  {option.patientName}
                  {option.cellularPhone && (
                    <span style={{ color: '#666', marginLeft: '8px' }}>
                      ({option.cellularPhone})
                    </span>
                  )}
                </span>
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    color: '#666',
                    fontSize: '0.9em',
                  }}
                >
                  <span>{option.patientID}</span>
                  {option.office?.officeName && (
                    <>
                      <span>|</span>
                      <span>{option.office.officeName}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      }}
    />
  );
};

export default PatientSearchBar;
