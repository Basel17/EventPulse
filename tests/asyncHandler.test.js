const asyncHandler = require("../utils/asyncHandler");

describe("asyncHandler", () => {
  test("resolves successful handlers", async () => {
    const req = {};
    const res = {};
    const next = jest.fn();

    const handler = asyncHandler(async () => "ok");
    await expect(handler(req, res, next)).resolves.toBe("ok");
    expect(next).not.toHaveBeenCalled();
  });

  test("passes rejected errors to next", async () => {
    const req = {};
    const res = {};
    const next = jest.fn();
    const error = new Error("boom");

    const handler = asyncHandler(async () => {
      throw error;
    });

    await handler(req, res, next);
    expect(next).toHaveBeenCalledWith(error);
  });
});
