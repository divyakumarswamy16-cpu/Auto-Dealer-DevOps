
const { test, beforeEach, after } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const Car = require("../src/models/Car");
const Service = require("../src/models/Service");
const app = require("../server");

// Mock database model methods
beforeEach(() => {
  Car.find = async () => [];
  Service.find = () => ({
    sort: async () => []
  });
});

test("GET /health should return 200 and healthy status", async () => {
  const response = await request(app).get("/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "success");
  assert.equal(response.body.message, "Auto Dealer API is healthy");
});

test("GET / should return backend running message", async () => {
  const response = await request(app).get("/");

  assert.equal(response.status, 200);
  assert.equal(response.text, "Auto Dealer Backend Server is Running!");
});

test("GET /api/cars should return an empty car list", async () => {
  const response = await request(app).get("/api/cars");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, []);
});

test("GET /api/services should return an empty booking list", async () => {
  const response = await request(app).get("/api/services");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, []);
});
