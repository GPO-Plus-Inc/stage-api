const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true
    },

    organization_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "organization",
      required: true,
      index: true
    },

    date: {
      type: String,
      required: true,
      index: true
    },

    status: {
      type: String,
      enum: [
        "clocked_out",
        "clocked_in",
        "lunch",
        "break"
      ],
      default: "clocked_out"
    },

    clock_in_time: Date,

    clock_out_time: Date,

    total_work_minutes: {
      type: Number,
      default: 0
    },

    total_lunch_minutes: {
      type: Number,
      default: 0
    },

    total_break_minutes: {
      type: Number,
      default: 0
    },

    lunch_start_time: Date,

    break_start_time: Date,

    clock_in_location: {
      latitude: Number,
      longitude: Number,
      accuracy: Number
    },

    clock_out_location: {
      latitude: Number,
      longitude: Number,
      accuracy: Number
    },

    tracking_enabled: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

attendanceSchema.index({
  user_id: 1,
  date: 1
}, {
  unique: true
});

module.exports = mongoose.model("attendance",attendanceSchema);