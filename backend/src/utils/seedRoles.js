import Role from "../models/role.js";
import { PERMISSIONS } from "./permissions.js";

export const seedRoles = async () => {
  const roles = [
    {
      name: "superadmin",
      permissions: [
        PERMISSIONS.CREATE_ARTICLE,
        PERMISSIONS.EDIT_ARTICLE,
        PERMISSIONS.DELETE_ARTICLE,
        PERMISSIONS.PUBLISH_ARTICLE,
        PERMISSIONS.VIEW_ARTICLE
      ]
    },
    {
      name: "manager",
      permissions: [
        PERMISSIONS.CREATE_ARTICLE,
        PERMISSIONS.EDIT_ARTICLE,
        PERMISSIONS.DELETE_ARTICLE,
        PERMISSIONS.PUBLISH_ARTICLE,
        PERMISSIONS.VIEW_ARTICLE
      ]
    },
    {
      name: "contributor",
      permissions: [
        PERMISSIONS.CREATE_ARTICLE,
        PERMISSIONS.EDIT_ARTICLE,
        PERMISSIONS.DELETE_ARTICLE,
        PERMISSIONS.VIEW_ARTICLE
      ]
    },
    {
      name: "viewer",
      permissions: [
        PERMISSIONS.VIEW_ARTICLE
      ]
    }
  ];

  for (const role of roles) {
    const exists = await Role.findOne({ name: role.name });
    if (!exists) {
      await Role.create(role);
      console.log(`Seeded role: ${role.name}`);
    }
  }
};
