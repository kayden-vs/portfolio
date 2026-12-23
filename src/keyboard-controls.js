import { skills, projectsFor } from "./constellations";

export function setupKeyboard(board, change) {
  const rows = [...document.querySelectorAll("#skills dl > div")];
  const tag = board.querySelector(".key-label");
  const status = document.querySelector("#key-status");
  const words = [];
  let centers,
    current = -1,
    group = null;

  // Keep the text readable independently of the sky chart.
  rows.forEach((row, category) => {
    row.addEventListener("click", (event) => {
      const key = event.target.dataset.key;
      if (key != null) select(Number(key), category, true);
    });
    const list = row.querySelector("dd");
    const names = list.textContent
      .split(",")
      .map((s) => s.trim().replace(/\s+/g, " "));
    list.replaceChildren();
    names.forEach((name, i) => {
      if (i) list.append(", ");
      const index = skills.findIndex(
        (cap) => cap.label === name && cap.category === category,
      );
      if (index < 0) return list.append(name);
      const word = document.createElement("span");
      word.textContent = name;
      word.dataset.key = index;
      words[index] = word;
      list.append(word);
    });
    row.addEventListener("pointerover", (event) => {
      if (board.disabled || event.pointerType === "touch") return;
      select(Number(event.target.dataset.key ?? -1), category);
    });
    row.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "touch") select(-1);
    });
  });

  function select(
    index,
    category = skills[index]?.category ?? null,
    play = false,
  ) {
    if (current === index && group === category && !play) return;
    words[current]?.classList.remove("sounding");
    current = index;
    group = category;
    rows.forEach((row, i) => row.classList.toggle("lit", i === group));
    words[index]?.classList.add("sounding");
    tag.hidden = index < 0;
    const name = skills[index]?.label ?? "";
    if (tag.textContent !== name) {
      const tape = document.createElement("span");
      tape.textContent = name;
      tag.replaceChildren(tape);

      status.textContent = name
        ? name +
          ", " +
          rows[group].querySelector("dt").textContent +
          " " +
          projectsFor(index).join(", ")
        : "";
    }
    change(index, category, play);
  }

  function pick(e) {
    if (!centers) return -1;
    const bounds = board.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width;
    const y = (e.clientY - bounds.top) / bounds.height;
    let nearest = -1;
    // Give small stars a generous touch target.
    let distance = 0.112 ** 2;
    for (let i = 0; i < centers.length; i += 2) {
      const d = (x - centers[i]) ** 2 + (y - centers[i + 1]) ** 2;
      if (d < distance) {
        distance = d;
        nearest = i / 2;
      }
    }
    if (nearest < 0 && Math.hypot(x - 0.5, y - 0.5) < 0.12) {
      return skills.findIndex((_, i) => Number.isFinite(centers[2 * i]));
    }
    return nearest;
  }

  board.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch" && !board.disabled) select(pick(e));
  });
  board.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "touch") select(-1);
  });
  board.addEventListener("click", (e) => {
    const index = e.detail ? pick(e) : Math.max(0, current);
    select(index, skills[index]?.category, index >= 0);
  });
  board.addEventListener("blur", () => select(-1));
  board.addEventListener("focus", () => {
    if (board.matches(":focus-visible") && current < 0) select(0);
  });

  const order = rows.map((row) =>
    Array.from(row.querySelectorAll("[data-key]"), (el) =>
      Number(el.dataset.key),
    ),
  );
  const arrows = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 };
  document.addEventListener("keydown", (e) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.defaultPrevented ||
      board.disabled ||
      document.querySelector("dialog[open], header.expanded")
    )
      return;
    const focused = document.activeElement === board;
    if (document.body.dataset.page !== "skills") {
      if (!focused) return;
      const box = board.getBoundingClientRect();
      if (box.bottom <= 0 || box.top >= innerHeight) return;
    }
    if (e.key === "Escape") return select(-1);
    if (focused && Object.hasOwn(arrows, e.key)) {
      e.preventDefault();
      const groupIndex = group ?? 0;
      const index = Math.max(0, order[groupIndex].indexOf(current));
      const step = arrows[e.key];
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const items = order[groupIndex];
        select(items[(index + step + items.length) % items.length]);
      } else {
        const items = order[(groupIndex + step + order.length) % order.length];
        select(items[Math.min(index, items.length - 1)]);
      }
      return;
    }
    if (e.repeat || !/^[a-z]$/i.test(e.key)) return;
    const code = e.key.toLowerCase();
    const matches = skills
      .map((cap, i) => (cap.label.toLowerCase().startsWith(code) ? i : -1))
      .filter((i) => i >= 0);
    if (matches.length) {
      const index = matches[(matches.indexOf(current) + 1) % matches.length];
      select(index, skills[index].category, true);
    }
  });
  return (points) => {
    centers = points;
  };
}
