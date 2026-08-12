const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 2 },
    description: { type: String, required: true, trim: true, minlength: 2 },
    date: { type: Date, required: true },
    location: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    capacity: { type: Number, required: true, min: 1 },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
