const request = require("supertest");
const app = require("../src/app");
describe("Health endpoint", () => {
  test("returns service health", async () => {
    const response = await request(app).get("/api/health");
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
  });
  test("returns JSON 404 for unknown route", async () => {
    const response = await request(app).get("/api/not-a-route");
    expect(response.statusCode).toBe(404);
  });
});
