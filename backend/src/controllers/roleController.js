import Role from "../models/role.js";
import User from "../models/user.js";

export const createRole = async (req, res) => {
  try {
    const { name, permissions } = req.body;
    const role = await Role.create({ name, permissions });
    res.status(201).json({ success:true, role });
  } catch (err) {
    res.status(400).json({ success:false, message: err.message });
  }
};

export const updateRolePermissions = async (req, res) => {
  try {
    const { roleId } = req.params;
    const updates = req.body.permissions;
    const role = await Role.findByIdAndUpdate(roleId, { permissions: updates }, { new: true });
    if (!role) return res.status(404).json({ success:false, message: "Role not found" });
    res.json({ success:true, role });
  } catch (err) {
    res.status(400).json({ success:false, message: err.message });
  }
};

// Assign role to a user
export const assignRoleToUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { roleName } = req.body; // or roleId
    const role = await Role.findOne({ name: roleName });
    if (!role) return res.status(404).json({ success:false, message: "Role not found" });

    const user = await User.findByIdAndUpdate(userId, { role: role.name }, { new: true }).select("-password");
    res.json({ success:true, user });
  } catch (err) {
    res.status(400).json({ success:false, message: err.message });
  }
};
