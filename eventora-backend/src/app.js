const express = require("express");
const cors = require("cors");

const eventRoutes = require("./routes/event.routes");
const bookingRoutes = require("./routes/booking.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => {
  res.send("Eventora backend running");
});

module.exports = app;
