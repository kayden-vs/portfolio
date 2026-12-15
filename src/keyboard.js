// Keep DOM shortcuts and the physical keyboard in the same order.
export const keycaps = [
  ["Go", "C++", "TS", "Py", "JS", "SQL"],
  ["API", "gRPC", "Kafka", "REST", "Proto", "{}"],
  ["Pg", "SQL", "Redis", "DB", "ORM", "Git"],
  ["Test", "OTel", "CI", "AWS", "Linux", "↵"],
].flatMap((row, r) =>
  row.map((label, i) => ({
    label,
    category: (r === 2 && i === 5) || (r === 3 && i >= 2) ? 4 : r,
  })),
);
