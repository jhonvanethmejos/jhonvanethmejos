const items = [
  { id: 1, name: "Item One" },
  { id: 2, name: "Item Two" },
];

function getAll() {
  return items;
}

function findById(id) {
  const item = items.find((i) => i.id === id);
  return item || null;
}

function create(name) {
  if (!name || typeof name !== "string" || name.trim() === "") {
    throw new Error("name is required");
  }
  const id = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const item = { id, name: name.trim() };
  items.push(item);
  return item;
}

module.exports = { getAll, findById, create };
