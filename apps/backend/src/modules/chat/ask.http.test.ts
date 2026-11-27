import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const execute = vi.hoisted(() => vi.fn());

vi.mock("../../infra/providers/index.js", () => ({
  embeddingProvider: { embedOne: vi.fn(async () => []) },
  llmProvider: {},
}));

vi.mock("./factories/ask.factory.js", async () => {
  const { AskController } = await import("./controllers/ask.controller.js");
  return { askFactory: () => new AskController({ execute }) };
});
const { setupApp } = await import("../../lib/app.js");
const app = setupApp();

beforeAll(() => app.ready());
afterAll(() => app.close());

describe("POST /api/ask", () => {
  it("400 quando question está vazio", async () => {
    const res = await app.inject({ method: "POST", url: "/api/ask", payload: { question: "" } });
    expect(res.statusCode).toBe(400);
  });

  it("200 quando pergunta sem filters", async () => {
    execute.mockResolvedValue({ answer: "ok", sources: [] });
    const res = await app.inject({
      method: "POST",
      url: "/api/ask",
      payload: { question: "Qual a receita?" },
    });
    expect(res.statusCode).toBe(200);
  });
});
