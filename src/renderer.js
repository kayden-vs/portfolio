import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { models } from "./models";
import { orange } from "./materials";
import avatar from "../assets/studio/avatar.bin";
import relay from "../assets/studio/relay.bin";
import zaraba from "../assets/studio/zaraba.bin";
import jobradar from "../assets/studio/jobradar.bin";
import sentinel from "../assets/studio/sentinel.bin";
import cipherbin from "../assets/studio/cipherbin.bin";
import badge from "../assets/studio/badge.bin";
import keys from "../assets/studio/keys.bin";
import merge from "../assets/studio/merge.bin";
import headset from "../assets/studio/headset.bin";

const baked = {
  avatar,
  relay,
  zaraba,
  jobradar,
  sentinel,
  cipherbin,
  badge,
  keys,
  merge,
  headset,
};
const { sin, cos, PI, min, max, abs } = Math;
const { damp, smoothstep } = T.MathUtils;
const distance = {
  avatar: 11.84,
  relay: 11.99,
  zaraba: 12.0,
  jobradar: 12.44,
  sentinel: 12.85,
  cipherbin: 12.15,
  badge: 12.22,
  keys: 13.2,
  merge: 11.45,
  headset: 10.7,
};

function shadeModel(root, bytes) {
  let cursor = 0;
  root.traverse((part) => {
    if (!part.isMesh) return;
    const count = part.geometry.attributes.position.count;
    part.geometry.setAttribute(
      "exposure",
      new T.BufferAttribute(bytes.subarray(cursor, cursor + count), 1, true),
    );
    cursor += count;
  });
  if (cursor !== bytes.length)
    throw Error("Bake vertex visibility again after changing the models");
}

// Combine rigid siblings (hair, vents, slots) after attaching their baked
// shading. Moving parts live in their own groups and keep their transforms.
function batch(root) {
  const groups = [];
  root.traverse((node) => {
    if (node.children.length > 1) groups.push(node);
  });
  for (const parent of groups) {
    const batches = new Map();
    for (const child of parent.children) {
      if (!child.isMesh) continue;
      const { material, geometry } = child;
      const key = [
        material.id,
        !!geometry.index,
        !!geometry.attributes.uv,
      ].join("/");
      if (!batches.has(key)) batches.set(key, []);
      batches.get(key).push(child);
    }
    for (const parts of batches.values()) {
      if (parts.length < 3) continue;
      const geometry = mergeGeometries(
        parts.map((mesh) => {
          mesh.updateMatrix();
          return mesh.geometry.applyMatrix4(mesh.matrix);
        }),
      );
      parent.remove(...parts);
      parent.add(new T.Mesh(geometry, parts[0].material));
    }
  }
}

export function createRenderer(canvas, notify, present) {
  const options = {
    alpha: true,
    antialias: false,
    powerPreference: "high-performance",
  };
  const gl = canvas.getContext("webgl2", options);
  if (!gl) return null;
  const renderer = new T.WebGLRenderer({ canvas, context: gl, ...options });
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  const software =
    debug &&
    /SwiftShader|llvmpipe|Software Rasterizer/i.test(
      gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
    );
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    notify({ lost: true });
  });
  canvas.addEventListener("webglcontextrestored", () =>
    notify({ restored: true }),
  );
  const scenes = new Map();
  function mount(name) {
    const redraw = () => notify({ dirty: name });
    const model = models[name](redraw),
      scene = new T.Scene(),
      camera = new T.PerspectiveCamera(27, 1, 0.12, 100);
    shadeModel(model.root, baked[name]);
    camera.position.set(0, name === "avatar" ? 0.37 : 0, distance[name]);
    camera.lookAt(0, name === "avatar" ? -0.85 : 0, 0);
    batch(model.root);
    scene.add(model.root);
    const state = {
      ...model,
      scene,
      camera,
      quality: 1,
      samples: 0,
      duration: 0,
    };
    scenes.set(name, state);
    return state;
  }

  // Send the switch centers with the exact frame being displayed. Project
  // the resting height so a rising key never moves its own hit target.
  const point = new T.Vector3();
  function switchCenters(board) {
    const centers = new Float32Array(board.caps.length * 2);
    board.caps.forEach(({ g }, i) => {
      point
        .set(g.position.x, g.position.y, 0.388 + 0.224)
        .applyMatrix4(board.body.matrixWorld)
        .project(board.camera);
      centers[2 * i] = (1 + point.x) / 2;
      centers[2 * i + 1] = (1 - point.y) / 2;
    });
    return centers;
  }

  function pose(m, view, frame) {
    const { root } = m;
    const { id, page, angle, twist, age } = view;
    const { x, y, t, dt, beat, paused, skill, key } = frame;
    const damped = (a, b, speed) => (paused ? b : damp(a, b, speed, dt));
    const out = paused ? 0 : page;
    const entrance = smoothstep(out, 0.18, 0.89);
    if (id !== "avatar") root.scale.setScalar(1 - 0.19 * entrance);

    switch (id) {
      case "avatar":
        root.rotation.y = out * 0.59;
        m.pose(
          t,
          x,
          y,
          beat,
          !paused && age < 0.76 ? sin((age / 0.76) * PI) ** 4 : 0,
        );
        break;
      case "badge": {
        const a = twist + 0.127 + 0.063 * sin(1.6 * t) + 0.088 * x + out * 0.16;
        root.rotation.set(0.037 + 0.15 * y, 0, a);
        root.position.set(2.52 * sin(a) - 0.31, 2.52 * (1 - cos(a)), 0);
        m.card.rotation.y = -0.116 + 0.254 * x + out * 0.65 + angle;
        break;
      }
      case "keys":
        root.rotation.set(
          0.46 + 0.085 * y,
          -0.191 + 0.11 * x + out * 0.37,
          -0.276 - 0.039 * sin(t * 0.52) + out * 0.071,
          "ZXY",
        );
        m.caps.forEach((o, i) => {
          const selected = i === key;
          const lit = key < 0 ? o.category === skill : selected;
          const press = !paused && selected && age < 0.13;
          // Settle the caps in a diagonal wave as the board enters view.
          const wave =
            1 -
            smoothstep(
              1 - out - 0.033 * ((i % 6) + Math.floor(i / 6)),
              0.11,
              0.56,
            );
          // Only the active switch (or group) carries the red accent.
          const neutral = skill !== null && o.mat === orange ? m.grey : o.mat;
          o.cap.material = lit ? orange : neutral;
          o.g.rotation.x = -0.62 * wave;
          o.g.position.z = damped(
            o.g.position.z,
            press
              ? 0.21
              : (selected ? 0.58 : lit ? 0.475 : 0.388) + 0.94 * wave,
            press ? 44 : 18,
          );
        });
        break;
      case "merge":
        root.rotation.set(
          0.13 + 0.177 * y + 0.14 * sin(0.84 * t),
          angle -
            0.336 +
            out * 0.964 +
            entrance * 1.8 +
            0.24 * cos(t * 0.775) +
            x * 0.27 +
            twist,
          0.18 + out * 0.46 + 0.18 * twist,
        );
        break;
      case "headset":
        root.rotation.set(
          0.024 + 0.21 * y + beat * 0.225,
          -0.39 + 0.32 * x + 0.31 * sin(t * 0.84) + out * 1.69,
          -0.26 + 0.066 * sin(t * 0.95),
        );
        root.position.y = sin(t * 1.47) * 0.093 - beat * 0.05;
        break;
    }
  }

  // Each piece keeps its place on the arc if the visitor changes selection
  // halfway through a turn. Render to one depth buffer while they overlap.
  const moving = new Map();
  let current;
  function exhibit(view, frame) {
    const { t, project, x, y, paused, direction } = frame;
    if (paused) moving.clear();
    if (current !== project || !moving.size) {
      for (const [name, motion] of moving) {
        if (name !== current) continue;
        motion.from = motion.offset;
        motion.to =
          Math.abs(motion.from) > 0.4 ? Math.sign(motion.from) : -direction;
        motion.start = t;
      }
      const from = moving.get(project)?.offset ?? (moving.size ? direction : 0);
      moving.set(project, { from, offset: from, to: 0, start: t });
      current = project;
    }
    const out = paused ? 0 : view.page;
    for (const [name, motion] of moving) {
      const selected = name === project;
      const progress = smoothstep(
        t - motion.start,
        0,
        selected ? 0.648 : 0.514,
      );
      if (!selected && progress >= 1) {
        moving.delete(name);
        continue;
      }
      const ease = selected ? progress ** 0.67 : progress;
      const offset = (motion.offset = T.MathUtils.lerp(
        motion.from,
        motion.to,
        ease,
      ));
      const away = abs(offset);
      if (away >= 1) continue;
      const object = scenes.get(name) || mount(name);
      const { root, yaw } = object;
      root.rotation.set(
        0.334 + y * 0.082 + out * 0.078,
        yaw +
          (selected ? view.angle : 0) +
          x * 0.142 +
          out * 0.31 +
          0.061 * sin(t * 1.41) +
          offset * 1.63,
        -0.041 + 0.024 * sin(t * 1.61) - offset * 0.33,
        "ZXY",
      );
      root.position.set(
        2.625 * offset,
        -0.034 + 0.055 * sin(t * 1.947) + 0.25 * away,
        -1.1 * away,
      );
      root.scale.setScalar(1 - away);
      object.animate(t);
      renderer.render(object.scene, object.camera);
      renderer.autoClear = false;
    }
    renderer.autoClear = true;
  }

  // Adjust only after sustained pressure. Ignore shader compilation, and
  // give the renderer headroom before restoring a higher pixel density.
  function tune(model, elapsed) {
    model.duration += elapsed;
    if (++model.samples < 30) return;
    const average = model.duration / model.samples;
    if (average > (software ? 28 : 18))
      model.quality = max(software ? 0.85 : 0.65, model.quality - 0.15);
    else if (average < (software ? 15 : 10))
      model.quality = min(1, model.quality + 0.1);
    model.samples = model.duration = 0;
  }

  function render(frame) {
    if (gl.isContextLost()) return;
    // Use one square buffer across overlapping stages. Never size a small
    // object to the largest artwork elsewhere on the page.
    const width = max(...frame.views.map((v) => v.size));
    const solo =
      frame.views.length === 1 && !frame.paused
        ? scenes.get(
            frame.views[0].id === "machine" ? frame.project : frame.views[0].id,
          )
        : null;
    const resolution =
      software && !frame.paused
        ? min(800, width * min(max(frame.dpr, 1.25), 1.5))
        : min(1440, width * min(max(1.5, frame.dpr), 2));
    const pixels = Math.round(resolution * (solo?.quality ?? 1));
    if (pixels !== canvas.width) renderer.setSize(pixels, pixels, false);
    const start = performance.now();
    for (const view of frame.views) {
      if (frame.demo !== undefined) {
        const object = scenes.get(frame.project) || mount(frame.project);
        const { root, yaw } = object;
        root.rotation.set(0.334, yaw, -0.041, "ZXY");
        root.position.set(0, -0.034, 0);
        root.scale.setScalar(1);
        object.animate(frame.demo, frame.demo);
        renderer.render(object.scene, object.camera);
        present(view.id, canvas);
        continue;
      }
      if (view.id === "machine") {
        exhibit(view, frame);
        present(view.id, canvas);
        continue;
      }
      const model = scenes.get(view.id) || mount(view.id);
      pose(model, view, frame);
      renderer.render(model.scene, model.camera);
      present(view.id, canvas, model.caps ? switchCenters(model) : undefined);
    }
    if (solo) tune(solo, performance.now() - start);
  }
  return { render };
}

if (typeof document === "undefined") {
  const send = (data) => self.postMessage(data);
  const studio = createRenderer(
    new OffscreenCanvas(1, 1),
    send,
    (id, canvas, centers) => {
      const image = canvas.transferToImageBitmap();
      self.postMessage({ id, image, centers }, [image]);
    },
  );
  if (!studio) send({ unavailable: true });
  else {
    self.onmessage = ({ data }) => {
      studio.render(data);
      send({ done: true });
    };
    send({ started: true });
  }
}
