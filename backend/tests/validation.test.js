const request = require("supertest");
const jwt = require("jsonwebtoken");

jest.mock("../src/models/User", () => ({
  findOne: jest.fn(),
  findById: jest.fn()
}));

jest.mock("../src/models/CareerRole", () => ({
  findById: jest.fn()
}));

process.env.JWT_SECRET = "test-jwt-secret";

const app = require("../src/app");
const User = require("../src/models/User");
const CareerRole = require("../src/models/CareerRole");

describe("Backend validation", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("GET /api/dashboard without a token returns 401", async () => {
    const response = await request(app).get("/api/dashboard");

    expect(response.statusCode).toBe(401);
    expect(response.type).toMatch(/json/);
    expect(response.body).toEqual({
      success: false,
      message: "Authentication required"
    });
  });

  test("register with a short password returns 400", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "short"
      });

    expect(response.statusCode).toBe(400);
    expect(response.type).toMatch(/json/);
    expect(response.body.success).toBe(false);
    expect(Array.isArray(response.body.errors)).toBe(true);
  });

  test("POST /api/skills/gap with a malformed roleId returns a 4xx JSON error", async () => {
    const token = jwt.sign({ id: "507f1f77bcf86cd799439011" }, process.env.JWT_SECRET);

    const response = await request(app)
      .post("/api/skills/gap")
      .set("Authorization", `Bearer ${token}`)
      .send({ roleId: "not-a-valid-object-id" });

    expect(response.statusCode).toBeGreaterThanOrEqual(400);
    expect(response.statusCode).toBeLessThan(500);
    expect(response.type).toMatch(/json/);
    expect(response.body.success).toBe(false);
    expect(CareerRole.findById).not.toHaveBeenCalled();
  });
});
