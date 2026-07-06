const Attendance = require("../../modal/attendance/attendanceModal");
const Token = require("../../modal/opaque/tokenModal");
const User = require("../../modal/admin/userModal");

function getTodayDate() {
    return new Date().toISOString().split("T")[0];
}

async function getCurrentUser(req) {

    const token = req.cookies.auth_token;

    if (!token) {
        return null;
    }

    const tokenRecord = await Token.findOne({ token });

    if (!tokenRecord) {
        return null;
    }

    return await User.findById(tokenRecord.user_id);
}

/*
|--------------------------------------------------------------------------
| CLOCK IN
|--------------------------------------------------------------------------
*/

exports.clockIn = async (req, res) => {

    try {

        const user = await getCurrentUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const {
            latitude,
            longitude,
            accuracy
        } = req.body;

        const today = getTodayDate();

        let attendance = await Attendance.findOne({
            user_id: user._id,
            date: today
        });

        if (attendance && attendance.clock_in_time && !attendance.clock_out_time) {
            return res.status(400).json({
                success: false,
                message: "Already clocked in"
            });
        }

        if (!attendance) {

            attendance = new Attendance({
                user_id: user._id,
                organization_id: user.organization_id,
                date: today
            });
        }

        attendance.status = "clocked_in";
        attendance.clock_in_time = new Date();
        attendance.tracking_enabled = true;

        attendance.clock_in_location = {
            latitude,
            longitude,
            accuracy
        };

        await attendance.save();

        return res.json({
            success: true,
            message: "Clock In Successful",
            attendance
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/*
|--------------------------------------------------------------------------
| CLOCK OUT
|--------------------------------------------------------------------------
*/

exports.clockOut = async (req, res) => {

    try {

        const user = await getCurrentUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const {
            latitude,
            longitude,
            accuracy
        } = req.body;

        const attendance = await Attendance.findOne({
            user_id: user._id,
            date: getTodayDate()
        });

        if (!attendance) {
            return res.status(400).json({
                success: false,
                message: "Attendance not found"
            });
        }

        attendance.clock_out_time = new Date();
        attendance.status = "clocked_out";
        attendance.tracking_enabled = false;

        attendance.clock_out_location = {
            latitude,
            longitude,
            accuracy
        };

        if (attendance.clock_in_time) {

            const totalMinutes =
                Math.floor(
                    (attendance.clock_out_time - attendance.clock_in_time)
                    / (1000 * 60)
                );

            attendance.total_work_minutes =
                totalMinutes
                - attendance.total_break_minutes
                - attendance.total_lunch_minutes;
        }

        await attendance.save();

        return res.json({
            success: true,
            message: "Clock Out Successful",
            attendance
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/*
|--------------------------------------------------------------------------
| START LUNCH
|--------------------------------------------------------------------------
*/

exports.startLunch = async (req, res) => {

    try {

        const user = await getCurrentUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const attendance = await Attendance.findOne({
            user_id: user._id,
            date: getTodayDate()
        });

        if (!attendance) {
            return res.status(400).json({
                success: false,
                message: "Attendance not found"
            });
        }

        attendance.status = "lunch";
        attendance.lunch_start_time = new Date();

        await attendance.save();

        return res.json({
            success: true,
            message: "Lunch Started",
            attendance
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/*
|--------------------------------------------------------------------------
| END LUNCH
|--------------------------------------------------------------------------
*/

exports.endLunch = async (req, res) => {

    try {

        const user = await getCurrentUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const attendance = await Attendance.findOne({
            user_id: user._id,
            date: getTodayDate()
        });

        if (!attendance || !attendance.lunch_start_time) {
            return res.status(400).json({
                success: false,
                message: "Lunch not started"
            });
        }

        const minutes = Math.floor(
            (new Date() - attendance.lunch_start_time)
            / (1000 * 60)
        );

        attendance.total_lunch_minutes += minutes;

        attendance.lunch_start_time = null;

        attendance.status = "clocked_in";

        await attendance.save();

        return res.json({
            success: true,
            message: "Lunch Ended",
            attendance
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/*
|--------------------------------------------------------------------------
| START BREAK
|--------------------------------------------------------------------------
*/

exports.startBreak = async (req, res) => {

    try {

        const user = await getCurrentUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const attendance = await Attendance.findOne({
            user_id: user._id,
            date: getTodayDate()
        });

        if (!attendance) {
            return res.status(400).json({
                success: false,
                message: "Attendance not found"
            });
        }

        attendance.status = "break";
        attendance.break_start_time = new Date();

        await attendance.save();

        return res.json({
            success: true,
            message: "Break Started",
            attendance
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/*
|--------------------------------------------------------------------------
| END BREAK
|--------------------------------------------------------------------------
*/

exports.endBreak = async (req, res) => {

    try {

        const user = await getCurrentUser(req);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const attendance = await Attendance.findOne({
            user_id: user._id,
            date: getTodayDate()
        });

        if (!attendance || !attendance.break_start_time) {
            return res.status(400).json({
                success: false,
                message: "Break not started"
            });
        }

        const minutes = Math.floor(
            (new Date() - attendance.break_start_time)
            / (1000 * 60)
        );

        attendance.total_break_minutes += minutes;

        attendance.break_start_time = null;

        attendance.status = "clocked_in";

        await attendance.save();

        return res.json({
            success: true,
            message: "Break Ended",
            attendance
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};