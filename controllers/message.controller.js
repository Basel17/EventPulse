const Event = require("../models/Event");
const Message = require("../models/Message");
const AppError = require("../utils/AppError");

const getAnnouncements = async (req, res, next) => {
  const event = await Event.findById(req.params.eventId);
  if (!event) return next(new AppError("Event not found", 404));

  const messages = await Message.find({ event: event._id })
    .populate("sender", "name email role")
    .sort({ createdAt: 1 });

  res.json({ eventId: event._id, messages });
};

const broadcastAnnouncement = async (req, res, next) => {
  const event = await Event.findById(req.params.eventId);
  if (!event) return next(new AppError("Event not found", 404));

  const messageDoc = await Message.create({
    event: event._id,
    sender: req.user.id,
    message: req.body.message
  });

  const message = await Message.findById(messageDoc._id)
    .populate("sender", "name email role");

  if (req.app.get("io")) {
    req.app.get("io").to(`event:${event._id}`).emit("announcement", message);
  }

  res.status(201).json({
    message: "Announcement broadcast successfully",
    announcement: message
  });
};

module.exports = { getAnnouncements, broadcastAnnouncement };
