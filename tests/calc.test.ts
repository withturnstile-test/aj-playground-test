import { describe, expect, it } from "vitest";

import { add, multiply, subtract } from "../src/calc";

describe("add", () => {
  it("adds two numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it.each([
    [0, 0, 0],
    [-1, 1, 0],
    [1.5, 2.25, 3.75],
  ])("add(%d, %d) = %d", (a, b, expected) => {
    expect(add(a, b)).toBeCloseTo(expected);
  });
});

describe("subtract", () => {
  it("subtracts two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  it.each([
    [0, 0, 0],
    [1, 5, -4],
    [0.3, 0.1, 0.2],
  ])("subtract(%d, %d) = %d", (a, b, expected) => {
    expect(subtract(a, b)).toBeCloseTo(expected);
  });
});

describe("multiply", () => {
  it("multiplies two numbers", () => {
    expect(multiply(4, 3)).toBe(12);
  });

  it.each([
    [0, 5, 0],
    [-2, 3, -6],
    [1.5, 2, 3],
  ])("multiply(%d, %d) = %d", (a, b, expected) => {
    expect(multiply(a, b)).toBeCloseTo(expected);
  });
});
