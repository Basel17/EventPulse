const mongoose = require("mongoose");
const Event = require("../models/Event");
const Registration = require("../models/Registration");
const AppError = require("../utils/AppError");

const populateEvent = (query) =>
  query.populate("category").populate("createdBy", "name email role");

const createEvent = async (req, res, next) => {
  const { title, description, date, location, city, capacity, category } = req.body;

  const event = await Event.create({
    title,
    description,
    date,
    location,
    city,
    capacity,
    category,
    createdBy: req.user.id
  });

  const populated = await populateEvent(Event.findById(event._id));
  res.status(201).json({
    message: "Event created successfully",
    event: populated
  });
};

const getEvents = async (req, res, next) => {
  const {
    category,
    city,
    startDate,
    endDate,
    page = 1,
    limit = 10,
    sort = "date",
    order = "asc",
    search
  } = req.query;

  const safePage = Math.max(parseInt(page, 10) || 1, 1);
  const safeLimit = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const filter = {};

  if (category) {
    if (!mongoose.isValidObjectId(category)) return next(new AppError("Invalid category id", 400));
    filter.category = category;
  }

  if (city) filter.city = new RegExp(`^${String(city).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");

  if (startDate || endDate) {
    filter.date = {};
    if (startDate) {
      const start = new Date(startDate);
      if (Number.isNaN(start.getTime())) return next(new AppError("Invalid startDate", 400));
      filter.date.$gte = start;
    }
    if (endDate) {
      const end = new Date(endDate);
      if (Number.isNaN(end.getTime())) return next(new AppError("Invalid endDate", 400));
      end.setHours(23, 59, 59, 999);
      filter.date.$lte = end;
    }
  }

  if (search) {
    const safeSearch = String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { title: new RegExp(safeSearch, "i") },
      { description: new RegExp(safeSearch, "i") }
    ];
  }

  const total = await Event.countDocuments(filter);
  const skip = (safePage - 1) * safeLimit;

  let events;

  if (sort === "registrations" || sort === "popularity") {
    events = await Event.aggregate([
      { $match: filter },
      {
        $lookup: {
          from: "registrations",
          let: { eventId: "$_id" },
          pipeline: [
            { $match: { $expr: { $and: [
              { $eq: ["$event", "$$eventId"] },
              { $eq: ["$status", "registered"] }
            ] } } }
          ],
          as: "registrations"
        }
      },
      { $addFields: { registrationsCount: { $size: "$registrations" } } },
      { $project: { registrations: 0 } },
      { $sort: { registrationsCount: order === "desc" ? -1 : 1, _id: 1 } },
      { $skip: skip },
      { $limit: safeLimit }
    ]);

    events = await Event.populate(events, [
      { path: "category" },
      { path: "createdBy", select: "name email role" }
    ]);
  } else {
    const sortDirection = order === "desc" ? -1 : 1;
    const sortField = sort === "date" ? "date" : "createdAt";

    events = await populateEvent(
      Event.find(filter)
        .sort({ [sortField]: sortDirection, _id: 1 })
        .skip(skip)
        .limit(safeLimit)
    );
  }

  res.json({
    total,
    currentPage: safePage,
    limit: safeLimit,
    events
  });
};

const getEvent = async (req, res, next) => {
  const event = await populateEvent(Event.findById(req.params.id));
  if (!event) return next(new AppError("Event not found", 404));

  const registrationsCount = await Registration.countDocuments({
    event: event._id,
    status: "registered"
  });

  res.json({ event, registrationsCount });
};

const updateEvent = async (req, res, next) => {
  const event = await Event.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!event) return next(new AppError("Event not found", 404));

  const populated = await populateEvent(Event.findById(event._id));
  res.json({
    message: "Event updated successfully",
    event: populated
  });
};

const deleteEvent = async (req, res, next) => {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) return next(new AppError("Event not found", 404));

  await Registration.deleteMany({ event: event._id });
  res.json({ message: "Event deleted successfully" });
};

module.exports = { createEvent, getEvents, getEvent, updateEvent, deleteEvent };
