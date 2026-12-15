import { keycaps } from "./keyboard.js";

export function setupKeyboard(board, change) {
  const rows = [...document.querySelectorAll("#skills dl > div")];
  const tag = board.querySelector(".key-label");
  const status = document.querySelector("#key-status");
  const words = [];
  let centers,
    current = -1,
    group = null;

  // Keep the entire list readable as ordinary text, including skills that
  // don't have a switch. Only the matching word reacts to a single key.
  rows.forEach((row, category) => {
    const list = row.querySelector("dd");
    const names = list.textContent.split(",").map((s) => s.trim());
    list.replaceChildren();
    names.forEach((name, i) => {
      if (i) list.append(", ");
      const index = keycaps.findIndex(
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
    category = keycaps[index]?.category ?? null,
    play = false,
  ) {
    if (current === index && group === category && !play) return;
    words[current]?.classList.remove("sounding");
    current = index;
    group = category;
    rows.forEach((row, i) => row.classList.toggle("lit", i === group));
    words[index]?.classList.add("sounding");
    tag.hidden = index < 0;
    const name = keycaps[index]?.label ?? "";
    if (tag.textContent !== name) {
      const tape = document.createElement("span");
      tape.textContent = name;
      tag.replaceChildren(tape);
      if (index >= 0) tag.style.setProperty("--column", index % 6);
      status.textContent = name
        ? name + ", " + rows[group].querySelector("dt").textContent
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
    // Include the narrow gaps between keys, especially for touch.
    let distance = 0.087 ** 2;
    for (let i = 0; i < centers.length; i += 2) {
      const d = (x - centers[i]) ** 2 + (y - centers[i + 1]) ** 2;
      if (d < distance) {
        distance = d;
        nearest = i / 2;
      }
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
    select(index, keycaps[index]?.category, index >= 0);
  });
  board.addEventListener("blur", () => select(-1));
  board.addEventListener("focus", () => {
    if (board.matches(":focus-visible") && current < 0) select(0);
  });

  const arrows = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -6, ArrowDown: 6 };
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
      const next = Math.max(0, current) + arrows[e.key];
      select((next + keycaps.length) % keycaps.length);
      return;
    }
    if (e.repeat || !/^[a-z]$/i.test(e.key)) return;
    const code = e.key.toLowerCase();
    const matches = keycaps
      .map((cap, i) => (cap.label.toLowerCase().startsWith(code) ? i : -1))
      .filter((i) => i >= 0);
    if (matches.length) {
      const index = matches[(matches.indexOf(current) + 1) % matches.length];
      select(index, keycaps[index].category, true);
    }
  });
  return (points) => {
    centers = points;
  };
}
