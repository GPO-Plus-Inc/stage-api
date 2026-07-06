const Token = require("../../modal/opaque/tokenModal");
const Attendance = require("../../modal/attendance/attendanceModal");
const LocationTrack = require("../../modal/tracking/locationTrackModal");

exports.locationUpdate = async (req, res) => {

  try {

    const token = req.cookies.auth_token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }

    const tokenRecord =
      await Token.findOne({ token });

    if (!tokenRecord) {
      return res.status(401).json({
        success: false,
        message: "Invalid token"
      });
    }

    const today = new Date()
      .toISOString()
      .split("T")[0];

    const attendance =
      await Attendance.findOne({
        user_id: tokenRecord.user_id,
        date: today
      });

    if (!attendance) {
      return res.status(400).json({
        success: false,
        message: "User not clocked in"
      });
    }

    const {
      latitude,
      longitude,
      accuracy,
      speed,
      heading,
      altitude,
      battery,
      device_time
    } = req.body;

    await LocationTrack.create({
      attendance_id: attendance._id,
      user_id: tokenRecord.user_id,

      latitude,
      longitude,
      accuracy,
      speed,
      heading,
      altitude,
      battery,

      device_time
    });

    return res.json({
      success: true
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};