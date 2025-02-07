/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Save, Clear, SwapHoriz } from '@mui/icons-material';
import {
  Box,
  Fade,
  Paper,
  Alert,
  Stack,
  Button,
  useTheme,
  Container,
  LinearProgress,
} from '@mui/material';

import { RBAC_ACTIONS } from 'src/redux/rbac/action';
import { ALIAS_ACTIONS } from 'src/redux/alias/action';

import AliasSelector from './alias-selector';
import PermissionsPanel from './PermissionsPanel';
import NoAliasSelected from './no-alias-selected';
import { UnsavedChangesDialog } from './RoleInfoDialog';

const AliasPermissionsManager = () => {
  const [selectedAlias, setSelectedAlias] = useState('');
  const [allPermissions, setAllPermissions] = useState([]);
  const [aliasPermissions, setAliasPermissions] = useState([]);
  const [searchAllPerms, setSearchAllPerms] = useState('');
  const [searchAliasPerms, setSearchAliasPerms] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [aliases, setAliases] = useState([]);
  const [isLoading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const rbacData = useSelector((reducers) => reducers.rbacReducer);
  const aliasData = useSelector((reducers) => reducers.aliasReducer);

  const fetchAliases = () => {
    dispatch({
      type: ALIAS_ACTIONS.GET_ALIASES,
      payload: {
        queryParams: {
          perPage: 1000,
          page: 1,
        },
      },
    });
  };

  const fetchAllPermissions = () => {
    dispatch({
      type: RBAC_ACTIONS.GET_ALL_PERMISSIONS,
      payload: {
        queryParams: {
          perPage: 1000,
          page: 1,
        },
      },
    });
  };

  const fetchPermissionsByAliasId = (aliasId) => {
    dispatch({
      type: ALIAS_ACTIONS.GET_PERMISSIONS,
      payload: {
        queryParams: {
          aliasId,
        },
      },
    });
  };

  useEffect(() => {
    fetchAliases();
    fetchAllPermissions();
  }, []);

  useEffect(() => {
    if (!selectedAlias) return;
    fetchPermissionsByAliasId(selectedAlias);
  }, [selectedAlias]);

  useEffect(() => {
    setAliases(aliasData.aliases || []);
  }, [aliasData.aliases]);

  useEffect(() => {
    setAllPermissions(rbacData.permissions || []);
    setAliasPermissions(aliasData.permissions || []);
  }, [rbacData.permissions, aliasData.permissions]);

  // Handle alias selection
  const handleAliasChange = (event) => {
    if (hasChanges) {
      setShowUnsavedDialog(true);
      return;
    }
    loadAliasPermissions(event.target.value);
  };

  const loadAliasPermissions = (aliasId) => {
    setSelectedAlias(aliasId);
    setAliasPermissions([]);
  };

  // Permission management
  const addPermission = (permission) => {
    setAliasPermissions((prev) => [...prev, permission]);
    setHasChanges(true);
  };

  const removePermission = ({ id }) => {
    setAliasPermissions((prev) => prev.filter((p) => p.id !== id));
    setHasChanges(true);
  };

  // Filter permissions based on search
  const filteredAllPermissions = allPermissions.filter(
    (p) =>
      !aliasPermissions.find((ap) => ap.id === p.id) &&
      p.name.toLowerCase().includes(searchAllPerms.toLowerCase())
  );

  const filteredAliasPermissions = aliasPermissions.filter((p) =>
    p.name.toLowerCase().includes(searchAliasPerms.toLowerCase())
  );

  // Save changes
  const handleSave = () => {
    setLoading(true);
    const permissionIds = aliasPermissions?.map((permission) => permission.id);
    dispatch({
      type: ALIAS_ACTIONS.ASSIGN_PERMISSIONS,
      payload: {
        body: {
          aliasId: selectedAlias,
          permissionIds,
        },
        onSuccess: () => {
          setLoading(false);
          setHasChanges(false);
        },
        onFailure: () => {
          setLoading(false);
          setHasChanges(false);
        },
      },
    });
  };
  const theme = useTheme();

  return (
    <Container maxWidth="xl">
      <Paper
        elevation={0}
        sx={{
          paddingY: 4,
          minHeight: 'calc(100vh - 32px)',
          // background: theme.palette.background.default,
          borderRadius: 3,
        }}
      >
        {isLoading && (
          <LinearProgress
            sx={{
              mb: 2,
              height: 6,
              borderRadius: 3,
              backgroundColor: theme.palette.primary.light,
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
                backgroundColor: theme.palette.primary.main,
              },
            }}
          />
        )}

        <Stack spacing={3} justifyContent="center" display="flex" alignItems="center">
          <AliasSelector
            selectedAlias={selectedAlias}
            aliases={aliases}
            onAliasChange={handleAliasChange}
          />

          {selectedAlias ? (
            <Fade in timeout={500}>
              <Box>
                {hasChanges && (
                  <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                    You have unsaved changes. Don't forget to save!
                  </Alert>
                )}

                <Paper
                  elevation={2}
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    background: theme.palette.background.paper,
                    height: 'calc(100vh - 300px)',
                    width: 'calc(100vw - 400px)',
                    display: 'flex',
                    gap: 3,
                  }}
                >
                  <PermissionsPanel
                    title="Available Permissions"
                    permissions={filteredAllPermissions}
                    searchValue={searchAllPerms}
                    onSearchChange={setSearchAllPerms}
                    onPermissionClick={addPermission}
                    isSource
                    icon={<SwapHoriz />}
                  />

                  <PermissionsPanel
                    title="Assigned Permissions"
                    permissions={filteredAliasPermissions}
                    searchValue={searchAliasPerms}
                    onSearchChange={setSearchAliasPerms}
                    onPermissionClick={removePermission}
                  />
                </Paper>

                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button
                    variant="contained"
                    size="large"
                    disabled={!hasChanges || isLoading}
                    onClick={handleSave}
                    startIcon={<Save />}
                    sx={{
                      borderRadius: 2,
                      textTransform: 'none',
                      px: 4,
                    }}
                  >
                    Save Changes
                  </Button>

                  {hasChanges && (
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => {
                        fetchPermissionsByAliasId(selectedAlias);
                        setHasChanges(false);
                      }}
                      startIcon={<Clear />}
                      sx={{
                        borderRadius: 2,
                        textTransform: 'none',
                      }}
                    >
                      Discard Changes
                    </Button>
                  )}
                </Stack>
              </Box>
            </Fade>
          ) : (
            <NoAliasSelected />
          )}
        </Stack>
      </Paper>

      <UnsavedChangesDialog
        open={showUnsavedDialog}
        onClose={() => setShowUnsavedDialog(false)}
        onContinue={() => {
          setShowUnsavedDialog(false);
          setHasChanges(false);
          loadAliasPermissions(selectedAlias);
        }}
      />
    </Container>
  );
};

export default AliasPermissionsManager;
