import * as T from "three";
import { portrait, cans } from "./portrait.js";
import { computer, keyboard, merge, badge } from "./desk.js";
function headset() {
  const root = new T.Group();
  const phones = cans(root);
  phones.position.y = -0.54;
  return { root };
}
export const models = {
  avatar: portrait,
  computer,
  badge,
  keys: keyboard,
  merge,
  headset,
};
