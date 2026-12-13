const request = require("supertest");
const app = require("../src/app");

describe("API Tests (integration tests)", () => {
  test("GET /health returns 200 and status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("GET / returns a message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("API is running");
  });

  test("GET /api/items returns a list", async () => {
    const res = await request(app).get("/api/items");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("GET /api/items/1 returns the item", async () => {
    const res = await request(app).get("/api/items/1");
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
  });

  test("GET /api/items/9999 returns 404", async () => {
    const res = await request(app).get("/api/items/9999");
    expect(res.statusCode).toBe(404);
  });
});
