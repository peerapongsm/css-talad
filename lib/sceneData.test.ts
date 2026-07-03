import { describe, it, expect } from "vitest";
import { sceneElements, getSceneElement } from "./sceneData";

describe("sceneElements registry", () => {
  it("has a healthy number of registered elements", () => {
    expect(sceneElements.length).toBeGreaterThanOrEqual(20);
  });

  it("every element has a non-empty id", () => {
    for (const el of sceneElements) {
      expect(el.id.trim().length).toBeGreaterThan(0);
    }
  });

  it("every element has a non-empty Thai label", () => {
    for (const el of sceneElements) {
      expect(el.label.trim().length).toBeGreaterThan(0);
    }
  });

  it("every element has a non-empty CSS snippet", () => {
    for (const el of sceneElements) {
      expect(el.snippet.trim().length).toBeGreaterThan(0);
    }
  });

  it("every snippet looks like CSS (contains a rule with braces)", () => {
    for (const el of sceneElements) {
      expect(el.snippet).toMatch(/[{][\s\S]*[}]/);
    }
  });

  it("has unique ids", () => {
    const ids = sceneElements.map((el) => el.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every element belongs to one of the six stalls or structure/cat groups", () => {
    const validGroups = new Set([
      "structure",
      "vegetable",
      "fruit",
      "pork",
      "fish",
      "flower",
      "curry",
      "cat",
    ]);
    for (const el of sceneElements) {
      expect(validGroups.has(el.group)).toBe(true);
    }
  });

  it("getSceneElement looks up a known id", () => {
    const el = getSceneElement("market-cat");
    expect(el?.label).toBe("แมวตลาด");
  });

  it("getSceneElement returns undefined for an unknown id", () => {
    expect(getSceneElement("does-not-exist")).toBeUndefined();
  });

  it("covers all six market stalls from the spec", () => {
    const groups = new Set(sceneElements.map((el) => el.group));
    expect(groups.has("vegetable")).toBe(true);
    expect(groups.has("fruit")).toBe(true);
    expect(groups.has("pork")).toBe(true);
    expect(groups.has("fish")).toBe(true);
    expect(groups.has("flower")).toBe(true);
    expect(groups.has("curry")).toBe(true);
  });
});
