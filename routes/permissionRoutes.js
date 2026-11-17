const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/requireAdmin");
const permissionController = require("../controller/admin/permissionController");

router.get("/permissions", auth, requireAdmin, permissionController.getPermissions);

router.post("/permissions", auth, requireAdmin, permissionController.createPermission);

module.exports = router;
