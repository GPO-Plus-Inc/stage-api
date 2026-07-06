const express = require("express");

const router = express.Router();

const controller = require("../controller/tracking/trackingController");

router.post("/location",controller.locationUpdate);

module.exports = router;