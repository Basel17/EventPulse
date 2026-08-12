const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongo;
let app;
let adminToken;
let categoryId;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongo.getUri();
  process.env.JWT_SECRET = "test_secret";
  process.env.JWT_EXPIRES_IN = "1h";

  jest.resetModules();

  const connectDB = require("../config/db");
  await connectDB();
  app = require("../app");

  const User = require("../models/User");
  const Category = require("../models/Category");

  const bcrypt = require("bcrypt");
  const password = await bcrypt.hash("123456", 10);

  await User.create({
    name: "Admin",
    email: "admin@test.com",
    password,
    role: "admin"
  });

  const category = await Category.create({
    name: "Technology",
    description: "Tech"
  });
  categoryId = category._id.toString();

  const login = await request(app)
    .post("/api/auth/login")
    .send({ email: "admin@test.com", password: "123456" });

  adminToken = login.body.token;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

describe("Events API", () => {
  test("creates an event", async () => {
    const response = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        title: "Test Event",
        description: "Technology event",
        date: "2026-12-20T10:00:00.000Z",
        location: "Cairo Center",
        city: "Cairo",
        capacity: 100,
        category: categoryId
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.event.title).toBe("Test Event");
  });

  test("lists events", async () => {
    const response = await request(app).get("/api/events");
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body.events)).toBe(true);
  });

  test("filters events by city", async () => {
    const response = await request(app).get("/api/events?city=Cairo");
    expect(response.statusCode).toBe(200);
    expect(response.body.events.length).toBeGreaterThan(0);
  });
});
