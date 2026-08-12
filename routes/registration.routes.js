const express = require("express");
const {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration
} = require("../controllers/registration.controller");
const { requireAuth, requireRole } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/events/:eventId", requireAuth, requireRole("attendee", "user"), registerForEvent);
router.get("/me", requireAuth, requireRole("attendee", "user"), getMyRegistrations);
router.delete("/:id", requireAuth, requireRole("attendee", "user"), cancelRegistration);

module.exports = router;
