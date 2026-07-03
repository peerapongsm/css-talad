import { describe, it, expect } from "vitest";
import { durianSpikePoints } from "./durianSpikes";

describe("durianSpikePoints", () => {
  it("returns one point-triplet string per spike", () => {
    const spikes = durianSpikePoints(16, 50, 50, 20, 40);
    expect(spikes).toHaveLength(16);
  });

  it("returns an empty array for zero or negative count", () => {
    expect(durianSpikePoints(0, 50, 50, 20, 40)).toEqual([]);
    expect(durianSpikePoints(-3, 50, 50, 20, 40)).toEqual([]);
  });

  it("each entry is three x,y pairs", () => {
    const [first] = durianSpikePoints(8, 0, 0, 10, 20);
    const pairs = first.split(" ");
    expect(pairs).toHaveLength(3);
    for (const pair of pairs) {
      expect(pair).toMatch(/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/);
    }
  });

  it("the first spike tip points straight right (angle 0) from center", () => {
    const [first] = durianSpikePoints(4, 100, 100, 10, 30);
    const tip = first.split(" ")[1];
    const [x, y] = tip.split(",").map(Number);
    expect(x).toBeCloseTo(130, 1);
    expect(y).toBeCloseTo(100, 1);
  });

  it("spike tips are farther from center than spike bases", () => {
    const cx = 0;
    const cy = 0;
    const innerR = 15;
    const outerR = 35;
    for (const spike of durianSpikePoints(12, cx, cy, innerR, outerR)) {
      const [baseA, tip, baseB] = spike.split(" ").map((p) => p.split(",").map(Number));
      const dist = (p: number[]) => Math.hypot(p[0] - cx, p[1] - cy);
      expect(dist(tip)).toBeGreaterThan(dist(baseA));
      expect(dist(tip)).toBeGreaterThan(dist(baseB));
    }
  });
});
