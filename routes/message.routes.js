const express = require("express");
const {
  getAnnouncements,
  broadcastAnnouncement
} = require("../controllers/message.controller");
const { requireAuth, requireRole } = require("../middleware/auth.middleware");
const validate = require("../middleware/validation.middleware");
const { announcementRules } = require("../middleware/validators");

const router = express.Router();

router.get(
  "/events/:eventId/announcements",
  requireAuth,
  getAnnouncements
);

router.post(
  "/events/:eventId/announcements",
  requireAuth,
  requireRole("admin"),
  announcementRules,
  validate,
  broadcastAnnouncement
);

module.exports = router;
