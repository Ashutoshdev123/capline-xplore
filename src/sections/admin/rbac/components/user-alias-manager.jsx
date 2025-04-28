/* eslint-disable react/no-unescaped-entities */
import { toast } from 'react-toastify';
import { useTheme } from '@emotion/react';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// eslint-disable-next-line perfectionist/sort-imports
import { alpha, styled } from '@mui/material/styles';
import {
  Security,
  PersonAdd,
  ArrowUpward,
  PersonAddAlt1,
  Save as SaveIcon,
  Clear as ClearIcon,
  Badge as BadgeIcon,
  AdminPanelSettings,
  Search as SearchIcon,
  Delete as DeleteIcon,
  PersonAdd as PersonAddIcon,
} from '@mui/icons-material';
import {
  Box,
  Fade,
  List,
  Card,
  Chip,
  Alert,
  Paper,
  Button,
  Divider,
  ListItem,
  Snackbar,
  TextField,
  Typography,
  IconButton,
  CardContent,
  ListItemText,
  Autocomplete,
  LinearProgress,
  InputAdornment,
  ListItemSecondaryAction,
} from '@mui/material';

import { USER_ACTIONS } from 'src/redux/user/action';
import { ALIAS_ACTIONS } from 'src/redux/alias/action';

// Styled Components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: alpha(theme.palette.background.paper, 0.8),
  backdropFilter: 'blur(8px)',
  transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: theme.shadows[4],
  },
}));

const StyledListItem = styled(ListItem)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius,
  marginBottom: theme.spacing(1),
  backgroundColor: theme.palette.background.paper,
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
  },
}));

const SearchTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.shape.borderRadius * 2,
    backgroundColor: theme.palette.background.paper,
    transition: theme.transitions.create(['background-color', 'box-shadow']),
    '&:hover': {
      backgroundColor: alpha(theme.palette.common.white, 0.95),
    },
    '&.Mui-focused': {
      backgroundColor: alpha(theme.palette.common.white, 1),
      boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
    },
  },
}));

const UserAliasManager = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchAllAliases, setSearchAllAliases] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const dispatch = useDispatch();
  const { allUsers } = useSelector((state) => state.userReducer);
  const { aliases, userAliases } = useSelector((state) => state.aliasReducer);

  // Initial data fetch
  useEffect(() => {
    dispatch({
      type: USER_ACTIONS.GET_ALL_USERS,
      payload: {
        body: { type: 'admins' },
        queryParams: { perPage: 1000, page: 1 },
      },
    });
    dispatch({
      type: ALIAS_ACTIONS.GET_ALIASES,
      payload: { queryParams: { perPage: 1000, page: 1 } },
    });
  }, [dispatch]);

  // Fetch user aliases when user is selected
  useEffect(() => {
    if (selectedUser) {
      dispatch({
        type: ALIAS_ACTIONS.GET_ALIAS_BY_USER_ID,
        payload: { queryParams: { userId: selectedUser.id } },
      });
    }
  }, [selectedUser, dispatch]);

  const filteredAllAliases = aliases.filter(
    (a) =>
      !userAliases.find((ua) => ua.id === a.id) &&
      a.name.toLowerCase().includes(searchAllAliases.toLowerCase())
  );

  const handleSave = () => {
    if (!selectedUser) return;

    setLoading(true);
    dispatch({
      type: ALIAS_ACTIONS.ASSIGN_ALIAS,
      payload: {
        body: {
          userId: selectedUser.id,
          aliasesIds: userAliases.map((a) => a.id),
        },
        onSuccess: () => {
          setLoading(false);
          setHasChanges(false);
          toast.success('Aliases assigned successfully');
        },
        onFailure: () => {
          setLoading(false);
          toast.error('Something went wrong!');
        },
      },
    });
  };

  return (
    <Box
      sx={{
        p: 4,
        height: '90vh',
        backgroundColor: (theme) => alpha(theme.palette.background.default, 0.7),
      }}
    >
      {isLoading && <LinearProgress sx={{ mb: 2, borderRadius: 1 }} />}

      <Box sx={{ maxWidth: 500, mb: 4, mx: 'auto' }}>
        <Autocomplete
          value={selectedUser}
          onChange={(event, newValue) => {
            if (hasChanges) {
              // Add unsaved changes dialog here
              return;
            }
            setSelectedUser(newValue);
            setHasChanges(false);
          }}
          getOptionLabel={(option) => `${option.name} (${option.email})`}
          options={allUsers}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Select User"
              size="medium"
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <>
                    <InputAdornment position="start">
                      <PersonAddIcon color="primary" />
                    </InputAdornment>
                    {params.InputProps.startAdornment}
                  </>
                ),
              }}
            />
          )}
        />
      </Box>

      {selectedUser ? (
        <Fade in>
          <Box>
            <Box sx={{ display: 'flex', gap: 4, mb: 4, height: '65vh' }}>
              {/* Available Aliases */}
              <StyledCard elevation={2} sx={{ width: '50%' }}>
                <CardContent sx={{ pb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <BadgeIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="h6">Available Aliases</Typography>
                  </Box>
                  <SearchTextField
                    fullWidth
                    size="medium"
                    placeholder="Search aliases..."
                    value={searchAllAliases}
                    onChange={(e) => setSearchAllAliases(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </CardContent>
                <Divider />
                <List sx={{ overflow: 'auto', flexGrow: 1, p: 2 }}>
                  {filteredAllAliases.map((alias) => (
                    <StyledListItem
                      key={alias.id}
                      button
                      onClick={() => {
                        dispatch({
                          type: ALIAS_ACTIONS.SET_STATE,
                          payload: { userAliases: [...userAliases, alias] },
                        });
                        setHasChanges(true);
                      }}
                    >
                      <ListItemText
                        primary={
                          <Typography variant="subtitle1" fontWeight="medium">
                            {alias.name}
                          </Typography>
                        }
                        secondary={alias.description}
                      />
                      <Chip
                        label="Add"
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ ml: 1 }}
                      />
                    </StyledListItem>
                  ))}
                </List>
              </StyledCard>

              {/* User's Aliases */}
              <StyledCard elevation={2} sx={{ width: '50%' }}>
                <CardContent sx={{ pb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <BadgeIcon color="secondary" sx={{ mr: 1 }} />
                    <Typography variant="h6">User's Aliases</Typography>
                  </Box>
                  <Typography color="text.secondary" variant="body2">
                    {userAliases.length} aliases assigned to {selectedUser.name}
                  </Typography>
                </CardContent>
                <Divider />
                <List sx={{ overflow: 'auto', flexGrow: 1, p: 2 }}>
                  {userAliases.map((alias) => (
                    <StyledListItem key={alias.id}>
                      <ListItemText
                        primary={
                          <Typography variant="subtitle1" fontWeight="medium">
                            {alias.name}
                          </Typography>
                        }
                        secondary={alias.description}
                      />
                      <ListItemSecondaryAction>
                        <IconButton
                          edge="end"
                          color="error"
                          onClick={() => {
                            dispatch({
                              type: ALIAS_ACTIONS.SET_STATE,
                              payload: {
                                userAliases: userAliases.filter((a) => a.id !== alias.id),
                              },
                            });
                            setHasChanges(true);
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </StyledListItem>
                  ))}
                </List>
              </StyledCard>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                disabled={!hasChanges || isLoading}
                onClick={handleSave}
                startIcon={<SaveIcon />}
                sx={{ px: 4, borderRadius: 2 }}
              >
                Save Changes
              </Button>

              {hasChanges && (
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => {
                    dispatch({
                      type: ALIAS_ACTIONS.GET_ALIAS_BY_USER_ID,
                      payload: { queryParams: { userId: selectedUser.id } },
                    });
                    setHasChanges(false);
                  }}
                  startIcon={<ClearIcon />}
                  sx={{ px: 4, borderRadius: 2 }}
                >
                  Discard Changes
                </Button>
              )}
            </Box>
          </Box>
        </Fade>
      ) : (
        <UserNotSelected />
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{ borderRadius: 2 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

const UserNotSelected = () => {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 8,
        mt: 4,
        textAlign: 'center',
        background: `linear-gradient(145deg, ${theme.palette.background.paper} 100%)`,
        border: '1px solid',
        borderColor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.200', borderRadius: 4,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: theme.palette.mode === 'dark'
          ? '0 4px 20px 0 rgba(255, 255, 255, 0.1), 0 8px 16px 0 rgba(208, 206, 206, 0.05)'
          : 'none',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        {[...Array(6)].map((_, i) => (
          <Security
            key={i}
            sx={{
              position: 'absolute',
              fontSize: 100,
              transform: `rotate(${i * 60}deg)`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </Box>

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
        }}
      >
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
          }}
        >
          <ArrowUpward
            sx={{
              color: theme.palette.primary.main,
              fontSize: 28,
              position: 'absolute',
              top: -40,
              animation: 'bounce 2s infinite',
              '@keyframes bounce': {
                '0%, 100%': {
                  transform: 'translateY(0)',
                  opacity: 0.5,
                },
                '50%': {
                  transform: 'translateY(-15px)',
                  opacity: 1,
                },
              },
            }}
          />

          <Box
            sx={{
              display: 'flex',
              gap: 2,
              alignItems: 'center',
              background: `linear-gradient(145deg, ${theme.palette.primary.light}20 0%, ${theme.palette.primary.main}10 100%)`,
              p: 3,
              borderRadius: 3,
            }}
          >
            <PersonAdd
              sx={{
                fontSize: 40,
                color: theme.palette.primary.main,
                opacity: 0.7,
              }}
            />
            <AdminPanelSettings
              sx={{
                fontSize: 48,
                color: theme.palette.primary.main,
              }}
            />
            <PersonAddAlt1
              sx={{
                fontSize: 40,
                color: theme.palette.primary.main,
                opacity: 0.7,
              }}
            />
          </Box>
        </Box>

        <Box sx={{ maxWidth: 450 }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              mb: 2,
              background: `linear-gradient(120deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              backgroundClip: 'text',
              textFillColor: 'transparent',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Select a User to Manage Aliases
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              lineHeight: 1.8,
              fontSize: '1.1rem',
            }}
          >
            Choose a user from the dropdown menu above to view and modify their aliases. You'll be
            able to assign new aliases or remove existing ones.
          </Typography>
        </Box>

        <Typography
          variant="caption"
          color="text.disabled"
          sx={{
            mt: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <Security sx={{ fontSize: 16 }} />
          User Access Management System
        </Typography>
      </Box>
    </Paper>
  );
};

export default UserAliasManager;
