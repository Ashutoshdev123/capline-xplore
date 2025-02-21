import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import {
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

import { SERVICE_CODE_ACTIONS } from 'src/redux/service-codes/action';

const ImportServiceCodes = ({ open, onClose, planId, fetchServiceCodes }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [internalOpen, setInternalOpen] = useState(open);
  const { importPreview } = useSelector((state) => state.serviceCodeReducer);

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
      type: SERVICE_CODE_ACTIONS.SERVICE_CODES_BULK_UPLOAD,
      payload: {
        body: {
          planId,
          serviceCodes: importPreview.filter(code => code['Service codes']),
        },
        onSuccess: () => {
          setLoading(false);
          dispatch({ type: SERVICE_CODE_ACTIONS.CLEAR_IMPORT_PREVIEW });
          fetchServiceCodes();
        },
        onFailure: () => setLoading(false),
      },
    });
  };
  

  const hasValidCodes = importPreview?.some(code => code['Service codes']);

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
              color: 'text.secondary'
            }}
          >
            Nothing to import !😕
          </Typography>
        ) : (
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Service Code</TableCell>
                  <TableCell>Frequency</TableCell>
                  <TableCell>Tooth Covered</TableCell>
                  <TableCell>Age</TableCell>
                  <TableCell>Pre Auth Needed</TableCell>
                  <TableCell>Downgrade</TableCell>
                  <TableCell>Import Type</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {importPreview?.filter(code => code['Service codes']).map((code, index) => (
                  <TableRow key={index}>
                    <TableCell>{code['Service codes']}</TableCell>
                    <TableCell>{code.Frequency || '-'}</TableCell>
                    <TableCell>{code['Tooth Covered'] || '-'}</TableCell>
                    <TableCell>{code.Age || '-'}</TableCell>
                    <TableCell>{code['Pre Auth Needed'] || '-'}</TableCell>
                    <TableCell>{code.Downgrade || '-'}</TableCell>
                    <TableCell>{code.importType}</TableCell>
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

ImportServiceCodes.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  planId: PropTypes.string.isRequired,
  fetchServiceCodes: PropTypes.func.isRequired
};

export default ImportServiceCodes;