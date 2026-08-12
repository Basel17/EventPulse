const jwt = require("jsonwebtoken");
const Registration = require("./models/Registration");
const Message = require("./models/Message");
const Event = require("./models/Event");

const setupSocket = (io) => {
  io.use((socket, next) => {
    try {
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.authorization?.replace("Bearer ", "");

      if (!token) return next(new Error("Authentication required"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded;
      next();
    } catch {
      next(new Error("Invalid or expired token"));
    }
  });

  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("join:event", async ({ eventId }, callback) => {
      try {
        const event = await Event.findById(eventId);
        if (!event) throw new Error("Event not found");

        if (socket.user.role !== "admin") {
          const registration = await Registration.findOne({
            user: socket.user.id,
            event: eventId,
            status: "registered"
          });
          if (!registration) throw new Error("You are not registered for this event");
        }

        const room = `event:${eventId}`;
        socket.join(room);
        callback?.({ success: true, room });
      } catch (error) {
        callback?.({ success: false, message: error.message });
      }
    });

    socket.on("announcement:send", async ({ eventId, message }, callback) => {
      try {
        if (socket.user.role !== "admin") throw new Error("Access denied");

        const event = await Event.findById(eventId);
        if (!event) throw new Error("Event not found");

        const saved = await Message.create({
          event: eventId,
          sender: socket.user.id,
          message
        });

        const populated = await Message.findById(saved._id)
          .populate("sender", "name email role");

        io.to(`event:${eventId}`).emit("announcement", populated);
        callback?.({ success: true, announcement: populated });
      } catch (error) {
        callback?.({ success: false, message: error.message });
      }
    });

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
};

module.exports = setupSocket;
