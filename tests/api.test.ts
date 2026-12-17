import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../src/app";
import db from "../src/db";

describe("Elements API", () => {
  beforeEach(() => {
    db.prepare("DELETE FROM elements").run();
  });

  it("POST /api/elements создаёт элемент", async () => {
    const res = await request(app).post("/api/elements").send({
      title: "Либерти",
      englishTitle: "Liberty",
      level: 3,
      category: "stunt",
      descriptionFlyer: "Техника флайера",
      descriptionBase: "Техника базы",
      safety: "Безопасность",
      photos: [],
      videos: [],
    });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Либерти");
  });

  it("POST /api/elements возвращает 400 при невалидных данных", async () => {
    const res = await request(app).post("/api/elements").send({ title: "" });
    expect(res.status).toBe(400);
  });

  it("GET /api/elements/:id возвращает 404 для несуществующего", async () => {
    const res = await request(app).get("/api/elements/nonexistent");
    expect(res.status).toBe(404);
  });

  it("GET /api/elements возвращает список", async () => {
    const res = await request(app).get("/api/elements");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("DELETE /api/elements/:id удаляет элемент", async () => {
    // Сначала создаём
    const created = await request(app).post("/api/elements").send({
      title: "Тест",
      englishTitle: "Test",
      level: 1,
      category: "stunt",
      descriptionFlyer: "a",
      descriptionBase: "b",
      safety: "c",
      photos: [],
      videos: [],
    });
    const id = created.body.id;

    const del = await request(app).delete(`/api/elements/${id}`);
    expect(del.status).toBe(204);

    const get = await request(app).get(`/api/elements/${id}`);
    expect(get.status).toBe(404);
  });
});
