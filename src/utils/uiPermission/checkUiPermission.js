const checkUiPermission = (
  userRole,
  permissions = [], // e.g. [{ name: "Manage Account", action: "manage" }]
  requiredPermissions = [] // e.g. [{ name: "Manage Account", action: "view" }]
) => {
  if (userRole === "Admin") return true; // Admin has full access
  // console.log(requiredPermissions)
  return requiredPermissions.some((required) => {
    const match = permissions.find((p) => p.name === required.name);
    
    if (!match) return false;
    // If required action is "view", allow "view" or "manage"
    if (required.action === "view") {
      return match.action === "view" || match.action === "manage" || match.action === "admin";
    }
    if (required.action === "manage") {
      return match.action === "admin" || match.action === "manage";
    }
    // Otherwise, action must match exactly
    return match.action === required.action;
  });
};

export default checkUiPermission;
