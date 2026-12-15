// The key names also identify their exact entries in the visible skills list.
// Layout is row-major, six switches per row. The final number adjusts optical size.
export const keycaps = [
  ["Go", 0, "go", 0.92],
  ["C++", 0, "cplusplus"],
  ["TypeScript", 0, "typescript", 0.55],
  ["Python", 0, "python"],
  ["JavaScript", 0, "javascript", 0.55],
  ["SQL", 0, "database"],

  ["REST APIs", 1, "api"],
  ["gRPC", 1],
  ["Kafka", 1, "apachekafka", 0.72],
  ["Protobuf", 1, "wire"],
  ["PostgreSQL", 2, "postgresql", 0.7],
  ["Redis", 2, "redis", 0.68],

  ["MySQL", 2, "mysql", 0.74],
  ["SQLite", 2, "sqlite"],
  ["Drizzle", 2, "drizzle"],
  ["OpenTelemetry", 3, "opentelemetry"],
  ["Prometheus", 3, "prometheus"],
  ["Grafana", 3, "grafana"],

  ["Vitest", 3, "vitest"],
  ["Docker", 4, "docker", 0.76],
  ["GitHub Actions", 4, "githubactions", 0.68],
  ["AWS (EC2)", 4, "amazonwebservices", 0.8],
  ["Linux", 4, "linux", 0.7],
  ["Git", 4, "git"],
].map(([label, category, icon, size = 0.63]) => ({
  label,
  category,
  icon,
  size,
}));
