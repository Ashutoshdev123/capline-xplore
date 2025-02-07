/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Save, Clear } from '@mui/icons-material';
import { Box, Fade, Alert, Button, Snackbar, LinearProgress } from '@mui/material';

import { RBAC_ACTIONS } from 'src/redux/rbac/action';
import { TEAM_ACTIONS } from 'src/redux/team/action';

import TeamSelector from './TeamSelector';
import RoleSelector from './RoleSelector';
import PermissionsPanel from './PermissionsPanel';
import { UnsavedChangesDialog } from './RoleInfoDialog';
import NoTeamAndRoleSelected from './team-or-role-not-selected';

const TeamPermissionsManager = () => {
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [teamPermissions, setTeamPermissions] = useState([]);
  const [searchAllPerms, setSearchAllPerms] = useState('');
  const [searchTeamPerms, setSearchTeamPerms] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const dispatch = useDispatch();
  const {
    roles,
    teamAvailablePermissions,
    teamPermissions: teamsCurrentPermissions,
  } = useSelector((state) => state.rbacReducer);
  const { teams } = useSelector((state) => state.teamReducer);

  useEffect(() => {
    dispatch({ type: RBAC_ACTIONS.GET_AVAILABLE_ROLES, payload: {} });
    dispatch({ type: TEAM_ACTIONS.GET_ALL_TEAMS, payload: { queryParams: { perPage: 100 } } });
  }, [dispatch]);

  useEffect(() => {
    if (selectedTeam && selectedRole) {
      dispatch({
        type: RBAC_ACTIONS.GET_TEAM_PERMISSIONS,
        payload: {
          queryParams: {
            teamId: selectedTeam,
            roleId: selectedRole,
          },
        },
      });
      dispatch({
        type: RBAC_ACTIONS.GET_TEAM_AVAILABLE_PERMISSIONS,
        payload: {
          queryParams: {
            teamId: selectedTeam,
            roleId: selectedRole,
          },
        },
      });
    }
  }, [selectedTeam, selectedRole, dispatch]);

  useEffect(() => {
    setTeamPermissions(teamsCurrentPermissions);
  }, [teamsCurrentPermissions]);

  const handleTeamChange = (event) => {
    if (hasChanges) {
      setShowUnsavedDialog(true);
      return;
    }
    setSelectedTeam(event.target.value);
    setTeamPermissions([]);
    setSelectedRole('');
  };

  const handleRoleChange = (event) => {
    if (hasChanges) {
      setShowUnsavedDialog(true);
      return;
    }
    setSelectedRole(event.target.value);
    setTeamPermissions([]);
  };

  const addPermission = (permission) => {
    setTeamPermissions((prev) => [...prev, permission]);
    setHasChanges(true);
  };

  const removePermission = ({ id }) => {
    setTeamPermissions((prev) => prev.filter((p) => p.id !== id));
    setHasChanges(true);
  };

  const filteredAvailablePermissions = teamAvailablePermissions.filter(
    (p) =>
      !teamPermissions.find((tp) => tp.id === p.id) &&
      p.name.toLowerCase().includes(searchAllPerms.toLowerCase())
  );

  const filteredTeamPermissions = teamPermissions.filter((p) =>
    p.name.toLowerCase().includes(searchTeamPerms.toLowerCase())
  );

  const handleSave = () => {
    const permissionIds = teamPermissions.map((permission) => permission.id);
    dispatch({
      type: RBAC_ACTIONS.MODIFY_TEAM_MAPPINGS,
      payload: {
        body: {
          teamId: selectedTeam,
          roleId: selectedRole,
          permissionIds,
        },
      },
    });
    setHasChanges(false);
  };

  return (
    <Box sx={{ p: 3, height: '100vh' }}>
      {isLoading && <LinearProgress sx={{ mb: 2 }} />}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '1rem',
        }}
      >
        <TeamSelector selectedTeam={selectedTeam} teams={teams} onTeamChange={handleTeamChange} />

        <RoleSelector
          selectedRole={selectedRole}
          roles={roles}
          onRoleChange={handleRoleChange}
          disabled={!selectedTeam}
        />
      </Box>
      {selectedTeam && selectedRole ? (
        <Fade in>
          <Box>
            <Box sx={{ display: 'flex', gap: 3, mb: 3, height: '65vh' }}>
              <PermissionsPanel
                title="Available Permissions"
                permissions={filteredAvailablePermissions}
                searchValue={searchAllPerms}
                onSearchChange={setSearchAllPerms}
                onPermissionClick={addPermission}
                isSource
              />

              <PermissionsPanel
                title="Team Permissions"
                permissions={filteredTeamPermissions}
                searchValue={searchTeamPerms}
                onSearchChange={setSearchTeamPerms}
                onPermissionClick={removePermission}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="contained"
                color="primary"
                disabled={!hasChanges || isLoading}
                onClick={handleSave}
                startIcon={<Save />}
              >
                Save Changes
              </Button>

              {hasChanges && (
                <Button
                  variant="outlined"
                  onClick={() => {
                    dispatch({
                      type: RBAC_ACTIONS.GET_TEAM_PERMISSIONS,
                      payload: {
                        queryParams: {
                          teamId: selectedTeam,
                          roleId: selectedRole,
                        },
                      },
                    });
                    setHasChanges(false);
                  }}
                  startIcon={<Clear />}
                >
                  Discard Changes
                </Button>
              )}
            </Box>
          </Box>
        </Fade>
      ) : (
        <NoTeamAndRoleSelected />
      )}

      <UnsavedChangesDialog
        open={showUnsavedDialog}
        onClose={() => setShowUnsavedDialog(false)}
        onContinue={() => {
          setShowUnsavedDialog(false);
          setHasChanges(false);
          setTeamPermissions([]);
        }}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default TeamPermissionsManager;
