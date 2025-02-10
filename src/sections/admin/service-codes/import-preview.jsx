/* eslint-disable react/prop-types */
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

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
  const { importPreview } = useSelector((state) => state.serviceCodeReducer);

  const handleConfirmImport = () => {
    setLoading(true);
    dispatch({
      type: SERVICE_CODE_ACTIONS.SERVICE_CODES_BULK_UPLOAD,
      payload: {
        body: { planId, serviceCodes: importPreview },
        onSuccess: () => {
          setLoading(false);
          onClose();
          fetchServiceCodes();
        },
        onFailure: () => {
          setLoading(false);
        },
      },
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{ className: 'rounded-lg' }}
    >
      <DialogTitle>
        <Typography variant="h6">Import Preview</Typography>
      </DialogTitle>
      <DialogContent>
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
              </TableRow>
            </TableHead>
            <TableBody>
              {importPreview?.map((code, index) => (
                <TableRow key={index}>
                  <TableCell>{code['Service codes']}</TableCell>
                  <TableCell>{code.Frequency}</TableCell>
                  <TableCell>{code['Tooth Covered']}</TableCell>
                  <TableCell>{code.Age}</TableCell>
                  <TableCell>{code['Pre Auth Needed']}</TableCell>
                  <TableCell>{code.Downgrade}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button onClick={handleConfirmImport} variant="contained" disabled={loading}>
          {loading ? 'Importing...' : 'Confirm Import'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ImportServiceCodes;
