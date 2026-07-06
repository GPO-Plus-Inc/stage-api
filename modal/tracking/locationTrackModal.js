const mongoose = require("mongoose");

const locationTrackSchema = new mongoose.Schema(
  {
    attendance_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "attendance",
      required: true,
      index: true
    },

    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true
    },

    latitude: {
      type: Number,
      required: true
    },

    longitude: {
      type: Number,
      required: true
    },

    accuracy: Number,

    speed: Number,

    heading: Number,

    altitude: Number,

    battery: Number,

    device_time: Date
  },
  {
    timestamps: true
  }
);

locationTrackSchema.index({
  user_id: 1,
  createdAt: -1
});

module.exports = mongoose.model("location_track",locationTrackSchema);