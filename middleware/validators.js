const { body } = require("express-validator");

const registerRules = [
  body("name").isString().trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").isString().isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

const loginRules = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").isString().notEmpty().withMessage("Password is required")
];

const eventRules = [
  body("title").isString().trim().isLength({ min: 2 }).withMessage("Title is required"),
  body("description").isString().trim().isLength({ min: 2 }).withMessage("Description is required"),
  body("date").isISO8601().withMessage("Valid date is required"),
  body("location").isString().trim().notEmpty().withMessage("Location is required"),
  body("city").isString().trim().notEmpty().withMessage("City is required"),
  body("capacity").isInt({ min: 1 }).withMessage("Capacity must be at least 1"),
  body("category").isMongoId().withMessage("Valid category id is required")
];

const eventPatchRules = [
  body("title").optional().isString().trim().isLength({ min: 2 }).withMessage("Invalid title"),
  body("description").optional().isString().trim().isLength({ min: 2 }).withMessage("Invalid description"),
  body("date").optional().isISO8601().withMessage("Invalid date"),
  body("location").optional().isString().trim().notEmpty().withMessage("Invalid location"),
  body("city").optional().isString().trim().notEmpty().withMessage("Invalid city"),
  body("capacity").optional().isInt({ min: 1 }).withMessage("Capacity must be at least 1"),
  body("category").optional().isMongoId().withMessage("Invalid category id")
];

const announcementRules = [
  body("message").isString().trim().isLength({ min: 1 }).withMessage("Message is required")
];

module.exports = {
  registerRules,
  loginRules,
  eventRules,
  eventPatchRules,
  announcementRules
};
