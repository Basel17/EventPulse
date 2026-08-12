const express = require("express");
const {
  createEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent
} = require("../controllers/event.controller");
const { requireAuth, requireRole } = require("../middleware/auth.middleware");
const validate = require("../middleware/validation.middleware");
const { eventRules, eventPatchRules } = require("../middleware/validators");

const router = express.Router();

router.get("/", getEvents);
router.get("/:id", getEvent);

router.post(
  "/",
  requireAuth,
  requireRole("admin"),
  eventRules,
  validate,
  createEvent
);

router.patch(
  "/:id",
  requireAuth,
  requireRole("admin"),
  eventPatchRules,
  validate,
  updateEvent
);

router.delete(
  "/:id",
  requireAuth,
  requireRole("admin"),
  deleteEvent
);

module.exports = router;
