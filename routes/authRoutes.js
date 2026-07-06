const express = require("express");
const router = express.Router();

const authController = require("../controller/auth/loginController");
const auth = require("../middleware/authMiddleware");

router.post("/login", authController.login);
router.get("/me", authController.me);
router.get("/bootstrap",auth,authController.bootstrap);

module.exports = router;