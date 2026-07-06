const express = require("express");
const router = express.Router();

const attendanceController =
  require("../controller/attendance/attendanceController");

router.post("/clock-in", attendanceController.clockIn);

router.post("/clock-out", attendanceController.clockOut);

router.post("/lunch/start", attendanceController.startLunch);
router.post("/lunch/end", attendanceController.endLunch);

router.post("/break/start", attendanceController.startBreak);
router.post("/break/end", attendanceController.endBreak);

module.exports = router;