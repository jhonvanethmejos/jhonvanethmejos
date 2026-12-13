const { getAll, findById, create } = require("../src/items");

describe("items business logic (unit tests)", () => {
  test("getAll returns the seeded list", () => {
    const list = getAll();
    expect(Array.isArray(list)).toBe(true);
    expect(list.length).toBeGreaterThanOrEqual(2);
  });

  test("findById returns the matching item", () => {
    const item = findById(1);
    expect(item).toMatchObject({ id: 1 });
  });

  test("findById returns null for an unknown id", () => {
    expect(findById(9999)).toBeNull();
  });

  test("create adds a new item with an auto id", () => {
    const before = getAll().length;
    const created = create("New Item");
    expect(created.name).toBe("New Item");
    expect(created.id).toBeGreaterThan(0);
    expect(getAll().length).toBe(before + 1);
  });

  test("create throws when name is empty", () => {
    expect(() => create("")).toThrow("name is required");
  });
});
