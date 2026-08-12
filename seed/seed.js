require("dotenv").config();

const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Category = require("../models/Category");
const Event = require("../models/Event");

const seed = async () => {
  try {
    await connectDB();

    const categoriesData = [
      { name: "Music", description: "Music related events" },
      { name: "Technology", description: "Technology related events" },
      { name: "Sports", description: "Sports related events" }
    ];

    const categories = [];
    for (const data of categoriesData) {
      categories.push(
        await Category.findOneAndUpdate(
          { name: data.name },
          data,
          { upsert: true, new: true, setDefaultsOnInsert: true }
        )
      );
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    const admin = await User.findOneAndUpdate(
      { email: "admin@eventpulse.com" },
      {
        name: "Admin User",
        email: "admin@eventpulse.com",
        password: hashedPassword,
        role: "admin"
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const attendee = await User.findOneAndUpdate(
      { email: "user@eventpulse.com" },
      {
        name: "Test User",
        email: "user@eventpulse.com",
        password: hashedPassword,
        role: "attendee"
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const events = [
      {
        title: "EventPulse Tech Conference",
        description: "A technology conference for developers.",
        date: new Date("2026-12-20T10:00:00Z"),
        location: "Cairo International Conference Center",
        city: "Cairo",
        capacity: 100,
        category: categories[1]._id,
        createdBy: admin._id
      },
      {
        title: "EventPulse Music Night",
        description: "Live music and entertainment.",
        date: new Date("2026-11-15T18:00:00Z"),
        location: "Alexandria Library",
        city: "Alexandria",
        capacity: 200,
        category: categories[0]._id,
        createdBy: admin._id
      },
      {
        title: "EventPulse Sports Day",
        description: "A community sports event.",
        date: new Date("2026-10-10T08:00:00Z"),
        location: "Cairo Stadium",
        city: "Cairo",
        capacity: 50,
        category: categories[2]._id,
        createdBy: admin._id
      }
    ];

    for (const event of events) {
      await Event.findOneAndUpdate(
        { title: event.title },
        event,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }

    console.log("Database Seeded Successfully");
    console.log({
      admin: "admin@eventpulse.com / 123456",
      attendee: "user@eventpulse.com / 123456"
    });

    await mongoose.disconnect();
  } catch (error) {
    console.error("Seed Failed:", error.message);
    process.exitCode = 1;
  }
};

seed();
