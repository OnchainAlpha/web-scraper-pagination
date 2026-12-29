"use strict";
function collectPages(page = 1, latest = false) {
  const pages = [
    [
      ["K1", "Ink", 12],
      ["K2", "Pencil", 3],
      ["K3", "Pen", 8],
    ],
    [
      ["K3", "Pen", 7],
      ["K4", "Brush", 15],
      ["K5", "Paper", 9],
    ],
    [
      ["K5", "Paper", 11],
      ["K6", "Clay", 4],
      ["K7", "Chalk", 6],
    ],
    [
      ["K2", "Pencil", 2],
      ["K7", "Chalk", 5],
      ["K8", "Canvas", 20],
    ],
  ];
  if (!Number.isInteger(page) || page < 1 || page > pages.length || typeof latest !== "boolean")
    throw new Error("Choose a valid sample page and price rule");
  const catalog = new Map(),
    current = [];
  let repeated = 0;
  for (let i = 0; i < page; i++) {
    for (const [id, name, price] of pages[i]) {
      const existing = catalog.get(id);
      if (existing) repeated++;
      if (i + 1 === page) current.push({ id, name, price, previous: existing?.price ?? null });
      if (!existing || latest) catalog.set(id, { id, name, price, source: i + 1 });
    }
  }
  return {
    catalog: [...catalog.values()],
    current,
    repeated,
    next: page < pages.length ? page + 1 : null,
  };
}
if (typeof module !== "undefined") module.exports = { collectPages };
