/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Save, Clear } from '@mui/icons-material';
import { Box, Fade, Alert, Button, Snackbar, LinearProgress } from '@mui/material';

import { RBAC_ACTIONS } from 'src/redux/rbac/action';

import RoleSelector from './RoleSelector';
import NoRoleSelected from './noRoleSelected';
// import CategoryFilter from './CategoryFilter';
import PermissionsPanel from './PermissionsPanel';
import { RoleInfoDialog, UnsavedChangesDialog } from './RoleInfoDialog';

const RolePermissionsManager = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [allPermissions, setAllPermissions] = useState([]);
  const [rolePermissions, setRolePermissions] = useState([]);
  const [searchAllPerms, setSearchAllPerms] = useState('');
  const [searchRolePerms, setSearchRolePerms] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [roles, setRoles] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [showRoleInfo, setShowRoleInfo] = useState();

  const dispatch = useDispatch();

  // ================================================================================================================
  const rbacData = useSelector((reducers) => reducers.rbacReducer);

  const fetchRoles = () => {
    dispatch({ type: RBAC_ACTIONS.GET_AVAILABLE_ROLES, payload: {} });
  };

  const fetchAllPermissions = () => {
    dispatch({
      type: RBAC_ACTIONS.GET_ALL_PERMISSIONS,
      payload: {
        queryParams: {
          perPage: 1000,
        },
      },
    });
  };

  const fetchPermissionsByRoleId = (roleId) => {
    dispatch({
      type: RBAC_ACTIONS.GET_PERMISSIONS_BY_ROLE_ID,
      payload: {
        queryParams: {
          roleId,
        },
      },
    });
  };

  useEffect(() => {
    fetchRoles();
    fetchAllPermissions();
  }, []);

  useEffect(() => {
    if (!selectedRole) return;
    fetchPermissionsByRoleId(selectedRole);
  }, [selectedRole]);

  useEffect(() => {
    setRoles(rbacData.roles);
  }, [rbacData.roles]);

  useEffect(() => {
    // console.log("###",rbacData.permissions)
    setAllPermissions(rbacData.permissions);
    setRolePermissions(rbacData.rolePermissions);
  }, [rbacData.rolePermissions, rbacData.permissions]);
  // ================================================================================================================

  // Handle role selection
  const handleRoleChange = (event) => {
    if (hasChanges) {
      setShowUnsavedDialog(true);
      return;
    }
    loadRolePermissions(event.target.value);
  };

  const loadRolePermissions = (roleId) => {
    setSelectedRole(roleId);
    setRolePermissions([]);
  };

  // Permission management
  const addPermission = (permission) => {
    setRolePermissions((prev) => [...prev, permission]);
    setHasChanges(true);
  };

  const removePermission = ({ id }) => {
    setRolePermissions((prev) => prev.filter((p) => p.id !== id));
    setHasChanges(true);
  };

  // Filter permissions based on search
  const filteredAllPermissions = allPermissions.filter(
    (p) =>
      !rolePermissions.find((rp) => rp.id === p.id) &&
      p.name.toLowerCase().includes(searchAllPerms.toLowerCase())
  );

  const filteredRolePermissions = rolePermissions.filter((p) =>
    p.name.toLowerCase().includes(searchRolePerms.toLowerCase())
  );

  // Save changes
  const handleSave = async () => {
    const permissionIds = rolePermissions?.map((permission) => permission.id);
    dispatch({
      type: RBAC_ACTIONS.MODIFY_MAPPINGS,
      payload: {
        body: {
          permissionIds,
        },
        queryParams: {
          roleId: selectedRole,
        },
      },
    });
  };

  return (
    <Box sx={{ p: 3, height: '90vh' }}>
      {isLoading && <LinearProgress sx={{ mb: 2 }} />}

      <RoleSelector
        selectedRole={selectedRole}
        roles={roles}
        onRoleChange={handleRoleChange}
        onInfoClick={() => setShowRoleInfo(true)}
      />

      {selectedRole ? (
        <Fade in>
          <Box>
            {/* <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            /> */}

            <Box sx={{ display: 'flex', gap: 3, mb: 3, height: '65vh' }}>
              <PermissionsPanel
                title="Available Permissions"
                permissions={filteredAllPermissions}
                searchValue={searchAllPerms}
                onSearchChange={setSearchAllPerms}
                onPermissionClick={addPermission}
                isSource
              />

              <PermissionsPanel
                title="Role Permissions"
                permissions={filteredRolePermissions}
                searchValue={searchRolePerms}
                onSearchChange={setSearchRolePerms}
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
                    fetchPermissionsByRoleId(selectedRole);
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
        <NoRoleSelected />
      )}

      <RoleInfoDialog
        open={showRoleInfo}
        onClose={() => setShowRoleInfo(false)}
        roleData={roles.find((r) => r.id === selectedRole)}
      />

      <UnsavedChangesDialog
        open={showUnsavedDialog}
        onClose={() => setShowUnsavedDialog(false)}
        onContinue={() => {
          setShowUnsavedDialog(false);
          setHasChanges(false);
          loadRolePermissions(selectedRole);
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

export default RolePermissionsManager;
