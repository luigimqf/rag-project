import { describe, expect, it } from "vitest";
import { reciprocalRankFusion } from "./reciprocal-rank.fusion";

const ids = (xs: { id: number }[]) => xs.map((x) => x.id);

describe("reciprocalRankFusion", () => {
  it("Prioriza item presente nas duas listas", () => {
    const result = reciprocalRankFusion([
      { items: [{ id: 1 }, { id: 2 }, { id: 3 }] },
      { items: [{ id: 4 }, { id: 3 }, { id: 5 }] },
    ]);
    console.log(result);
    expect(ids(result)[0]).toBe(3);
  });

  it("Calcula score como weight / (k + rank)", () => {
    const [first] = reciprocalRankFusion([{ items: [{ id: 1 }], weight: 2 }], 60);
    expect(first?.score).toBeCloseTo(2 / 61);
  });

  it("Peso maior vence empate", () => {
    const result = reciprocalRankFusion([
      { items: [{ id: 1 }], weight: 1 },
      { items: [{ id: 2 }], weight: 2 },
    ]);
    expect(ids(result)).toEqual([2, 1]);
  });

  it("não duplica itens e lida com listas vazias", () => {
    expect(reciprocalRankFusion([{ items: [] }, { items: [] }])).toEqual([]);
    const result = reciprocalRankFusion([{ items: [{ id: 1 }] }, { items: [{ id: 1 }] }]);
    expect(result).toHaveLength(1);
  });
});
