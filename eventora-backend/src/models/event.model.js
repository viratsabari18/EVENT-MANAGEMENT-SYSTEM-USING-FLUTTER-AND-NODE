const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  location: String,
  price: Number,
  bannerUrl: String,
  totalSeats: Number,
  bookedSeats: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model("Event", eventSchema);
