const AppError = require("../utils/AppError");

describe("AppError", () => {
  test("creates an operational error with message and status", () => {
    const error = new AppError("Not found", 404);
    expect(error.message).toBe("Not found");
    expect(error.statusCode).toBe(404);
    expect(error.isOperational).toBe(true);
  });

  test("defaults to status 500", () => {
    const error = new AppError("Something went wrong");
    expect(error.statusCode).toBe(500);
  });
});
