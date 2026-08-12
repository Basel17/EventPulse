const Event = require("../models/Event");
const Registration = require("../models/Registration");
const AppError = require("../utils/AppError");

const registerForEvent = async (req, res, next) => {
  const event = await Event.findById(req.params.eventId);
  if (!event) return next(new AppError("Event not found", 404));

  const existing = await Registration.findOne({
    user: req.user.id,
    event: event._id
  });

  if (existing && existing.status === "registered") {
    return next(new AppError("Already registered for this event", 400));
  }

  const registeredCount = await Registration.countDocuments({
    event: event._id,
    status: "registered"
  });

  if (registeredCount >= event.capacity) {
    return next(new AppError("Event is full", 400));
  }

  let registration;
  if (existing) {
    existing.status = "registered";
    registration = await existing.save();
  } else {
    registration = await Registration.create({
      user: req.user.id,
      event: event._id,
      status: "registered"
    });
  }

  const populated = await Registration.findById(registration._id)
    .populate("event")
    .populate("user", "name email");

  res.status(201).json({
    message: "Registered successfully",
    registration: populated
  });
};

const getMyRegistrations = async (req, res) => {
  const registrations = await Registration.find({
    user: req.user.id,
    status: "registered"
  })
    .populate("event")
    .sort({ createdAt: -1 });

  res.json({ registrations });
};

const cancelRegistration = async (req, res, next) => {
  const registration = await Registration.findOne({
    _id: req.params.id,
    user: req.user.id,
    status: "registered"
  });

  if (!registration) {
    return next(new AppError("Registration not found", 404));
  }

  await registration.deleteOne();

  res.json({ message: "Registration cancelled successfully" });
};

module.exports = { registerForEvent, getMyRegistrations, cancelRegistration };
