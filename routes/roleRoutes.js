var express = require('express');
var router = express.Router();

const auth = require("../middleware/authMiddleware");
const permission = require("../middleware/checkPermission");
const requireAdmin = require("../middleware/requireAdmin");
const {createRole,getRoles,updateRolePermissions} = require("../controller/admin/roleController");

router.post(
  "/roles",
  auth,
  requireAdmin,
  permission("role.create"),
  createRole
);

router.get(
  "/roles",
  auth,
  permission("role.view"),
  getRoles
);

router.put("/updateRolePermissions/:id",auth,requireAdmin,updateRolePermissions)

module.exports = router;
