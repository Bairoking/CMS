import Role from "../models/role.js";

export const checkPermission = (perm) => {
  return async (req, res, next) => {
    try {
      // req.user.role holds role name string
      const roleName = req.user?.role;
      if (!roleName) return res.status(403).json({ success:false, message: "No role assigned" });

      const role = await Role.findOne({ name: roleName });
      if (!role) return res.status(403).json({ success:false, message: "Role not found" });

      // permission is boolean on role.permissions
      if (role.permissions && role.permissions[perm]) {
        return next();
      } else {
        return res.status(403).json({ success:false, message: "Permission denied" });
      }
    } catch (err) {
      console.error(err);
      res.status(500).json({ success:false, message: "Server error" });
    }
  };
};
