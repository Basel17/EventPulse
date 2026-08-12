const express = require("express");
const { register, login } = require("../controllers/auth.controller");
const validate = require("../middleware/validation.middleware");
const { registerRules, loginRules } = require("../middleware/validators");

const router = express.Router();

router.post("/register", registerRules, validate, register);
router.post("/login", loginRules, validate, login);

module.exports = router;
