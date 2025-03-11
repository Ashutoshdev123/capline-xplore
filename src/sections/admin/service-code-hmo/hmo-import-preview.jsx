/* eslint-disable react/prop-types */
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import {
  Chip,
  Table,
  Paper,
  Dialog,
  Button,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  DialogTitle,
  DialogActions,
  DialogContent,
  TableContainer,
} from '@mui/material';

import { HMO_SERVICE_CODE_ACTIONS } from 'src/redux/hmo-service-code/action';

const HmoImportServiceCodes = ({ open, onClose, pcsId, fetchServiceCodes }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [internalOpen, setInternalOpen] = useState(open);
  const { hmoimportPreview } = useSelector((state) => state.hmoServiceCodeReducer);
  const serviceCodeMap = new Map();

  const filteredPreview = hmoimportPreview
    ?.filter((code) => code['Service codes'])
    ?.filter((code) => {
      const serviceCode = code['Service codes'];

      if (serviceCodeMap.has(serviceCode)) {
        const existingRecord = serviceCodeMap.get(serviceCode);

        const isDifferent =
          existingRecord['Pcs Name'] !== code['Pcs Name'] ||
          existingRecord['Patient Portion'] !== code['Patient Portion'] ||
          existingRecord['Insurance Portion'] !== code['Insurance Portion'] ||
          existingRecord.Amount !== code.Amount;

        return isDifferent;
      }

      serviceCodeMap.set(serviceCode, code);
      return true;
    });

  useEffect(() => {
    setInternalOpen(open);
  }, [open]);

  const handleInternalClose = useCallback(() => {
    setInternalOpen(false);
    onClose();
  }, [onClose]);

  const handleConfirmImport = () => {
    setLoading(true);
    handleInternalClose();

    dispatch({
      type: HMO_SERVICE_CODE_ACTIONS.HMO_SERVICE_CODE_BULK_UPLOAD,
      payload: {
        body: {
          pcsId,
          serviceCodes: filteredPreview,
        },
        onSuccess: () => {
          setLoading(false);
          fetchServiceCodes();
        },
        onFailure: () => setLoading(false),
      },
    });
  };

  const hasValidCodes = filteredPreview?.length > 0;

  return (
    <Dialog
      open={internalOpen}
      onClose={handleInternalClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{ className: 'rounded-lg' }}
    >
      <DialogTitle>
        <Typography variant="h6">Import Preview</Typography>
      </DialogTitle>
      <DialogContent>
        {!hasValidCodes ? (
          <Typography
            variant="h3"
            sx={{
              textAlign: 'center',
              my: 4,
              color: 'text.secondary',
            }}
          >
            Nothing to import! 😕
          </Typography>
        ) : (
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Service Code</TableCell>
                <TableCell>Pcs Name</TableCell>
                <TableCell>Patient Portion</TableCell>
                <TableCell>Insurance Portion</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Import Type</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredPreview?.map((code, index) => (
                  <TableRow key={index}>
                    <TableCell>{code['Service codes']}</TableCell>
                    <TableCell>{code['Pcs Name'] || '-'}</TableCell>
                    <TableCell>{code['Patient Portion'] || '-'}</TableCell>
                    <TableCell>{code['Insurance Portion'] || '-'}</TableCell>
                    <TableCell>{code.Amount || '-'}</TableCell>
                    <TableCell align="center">
                      <Chip
                        label={code.importType}
                        size="small"
                        sx={{
                          borderRadius: '4px 4px',
                          border:
                            code.importType === 'UPDATE'
                              ? '1px solid #FFA726'
                              : '1px solid #2E7D32',
                          backgroundColor: 'transparent',
                          color: code.importType === 'UPDATE' ? '#FFA726' : '#2E7D32',
                          fontWeight: 'bold',
                          '& .MuiChip-label': {
                            padding: '0 8px',
                          },
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={handleInternalClose} variant="outlined">
          Cancel
        </Button>
        <Button
          onClick={handleConfirmImport}
          variant="contained"
          disabled={loading || !hasValidCodes}
        >
          {loading ? 'Importing...' : 'Confirm Import'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

HmoImportServiceCodes.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  pcsId: PropTypes.string.isRequired,
  fetchServiceCodes: PropTypes.func.isRequired,
};

export default HmoImportServiceCodes;