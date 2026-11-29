import { createRoot, extend } from "@react-three/fiber";
import {
  BufferGeometry,
  BufferAttribute,
  ShaderMaterial,
  Points,
  WebGLRenderer,
  OrthographicCamera,
  Vector2,
  Color,
} from "three";
import { gsap } from "gsap";

const vertex = `
attribute vec3 target;
uniform float morph, clockTime, power, aspect, dotSize, arcade, ambient;
uniform vec2 cursor;
varying float heat;
void main(){
 vec2 p=mix(position.xy,target.xy,morph);
 float phase=position.z*6.28318;
 float swirl=sin(3.1*p.y+phase+clockTime*.6);
 p+=vec2(swirl,cos(3.1*p.x+phase+clockTime*.6))*(1.-morph)*.13;
 p.y+=sin(clockTime*.65+p.x*4.+phase)*ambient*.06;
 vec2 delta=(p-cursor)*vec2(aspect,1.);
 float dist=length(delta);
 heat=exp(-dist*4.)*power;
 float travel=mix(.08,.31,step(.20,position.z));
 p+=normalize(delta+vec2(.00001))*vec2(1./aspect,1.)*exp(-dist*6.)*power*travel;
 gl_Position=vec4(p,0.,1.);
 gl_PointSize=mix(dotSize,dotSize*1.9,arcade)*(1.+heat*.35);
}`;
const fragment = `
uniform vec3 ink;
uniform float arcade;
varying float heat;
void main(){
 float radius=length(gl_PointCoord-.5);
 float alpha=mix(1.-smoothstep(.32,.5,radius),1.,arcade);
 if(alpha<.02)discard;
 gl_FragColor=vec4(mix(ink,vec3(1.,.48,.22),min(heat*1.6,1.)),alpha);
}`;
type Host = HTMLElement;
function random(i: number) {
  const value = Math.sin(i * 91.73 + 3.19) * 43758.5453;
  return value - Math.floor(value);
}
function positions(
  host: Host,
  label: string,
  width: number,
  height: number,
  count: number,
) {
  const result = new Float32Array(count * 3);
  let pixels: number[] = [];
  let gridWidth = 0;
  let gridHeight = 0;
  const plot = host.dataset.field === "plot";
  const values: number[] = plot ? JSON.parse(host.dataset.values || "[]") : [];
  const max = Math.max(500, Math.ceil(Math.max(0, ...values) / 250) * 250);
  if (label && !plot) {
    const sample = document.createElement("canvas");
    gridWidth = sample.width = Math.ceil(Math.min(1400, width));
    gridHeight = sample.height = Math.max(
      1,
      Math.ceil((height * gridWidth) / width),
    );
    const ctx = sample.getContext("2d", { willReadFrequently: true })!;
    const css = getComputedStyle(host),
      ratio = gridWidth / width;
    const hero = host.dataset.field === "name";
    const size = hero ? parseFloat(css.fontSize) * ratio : gridHeight * 0.82;
    ctx.font =
      (hero ? css.fontWeight : "600") + " " + size + "px " + css.fontFamily;
    ctx.letterSpacing =
      (hero ? parseFloat(css.letterSpacing) * ratio : -size * 0.06) + "px";
    const metrics = ctx.measureText(label);
    const scale = Math.min(1, gridWidth / Math.max(1, metrics.width));
    const asc = metrics.fontBoundingBoxAscent || size * 0.8;
    const desc = metrics.fontBoundingBoxDescent || size * 0.2;
    ctx.scale(scale, 1);
    ctx.fillText(
      label,
      hero ? 0 : (gridWidth / scale - metrics.width) / 2,
      (gridHeight + asc - desc) / 2,
    );
    const data = ctx.getImageData(0, 0, gridWidth, gridHeight).data;
    for (let i = 3; i < data.length; i += 4)
      if (data[i] > 144) pixels.push((i - 3) / 4);
  }
  // Select an evenly distributed dot lattice, then permute it for the morph.
  let lattice: number[] = [];
  if (pixels.length) {
    const occupied = new Set(pixels);
    const stride = Math.max(1, Math.sqrt(pixels.length / count));
    for (let y = 0; y < gridHeight; y += stride)
      for (let x = 0; x < gridWidth; x += stride) {
        const pixel = Math.floor(y) * gridWidth + Math.floor(x);
        if (occupied.has(pixel)) lattice.push(pixel);
      }
    if (!lattice.length) lattice = pixels;
  }
  for (let i = 0; i < count; i++) {
    let x, y;
    if (values.length) {
      const n = i % values.length,
        a = random(i) * Math.PI * 2,
        r = Math.sqrt(random(i + 2)) * 4;
      x = (n + 0.5) / 8 + (Math.cos(a) * r) / width;
      y = 1 - values[n] / max + (Math.sin(a) * r) / height;
    } else if (lattice.length) {
      const p = lattice[(i * 7919) % lattice.length];
      x = ((p % gridWidth) + 0.5) / gridWidth;
      y = (Math.floor(p / gridWidth) + 0.5) / gridHeight;
    } else {
      x = random(i + 1);
      y = 0.51 + Math.sin(x * 9) * 0.14 + (random(i + 7) - 0.5) * 0.17;
    }
    result[i * 3] = x * 2 - 1;
    result[i * 3 + 1] = 1 - y * 2;
    result[i * 3 + 2] = random(i + 11);
  }
  return result;
}
export async function mountField(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  count: number,
) {
  extend({ OrthographicCamera });
  const name = document.querySelector<Host>("[data-field=name]");
  if (!name) throw Error("Missing name field");
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: false,
  });
  renderer.setClearColor(0, 0);
  const dpr = Math.min(window.devicePixelRatio, 1.75);
  canvas.className = "signal-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.points = String(count);
  const geo = new BufferGeometry();
  const source = new BufferAttribute(new Float32Array(count * 3), 3);
  const target = new BufferAttribute(new Float32Array(count * 3), 3);
  for (let i = 0; i < count; i++)
    source.setXYZ(i, random(i) * 2 - 1, random(i + 8) * 2 - 1, random(i + 11));
  geo.setAttribute("position", source);
  geo.setAttribute("target", target);
  const u = {
    morph: { value: 0 },
    clockTime: { value: 0 },
    power: { value: 0 },
    aspect: { value: 1 },
    dotSize: { value: 2 },
    arcade: { value: 0 },
    ambient: { value: 0 },
    cursor: { value: new Vector2(-4, -4) },
    ink: { value: new Color() },
  };
  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: u,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const points = new Points(geo, material);
  points.frustumCulled = false;
  const root = createRoot(canvas);
  const initial = name.getBoundingClientRect();
  await root.configure({
    gl: renderer,
    camera: new OrthographicCamera(-1, 1, 1, -1, 0.1, 10),
    frameloop: "never",
    dpr,
    size: { width: initial.width, height: initial.height, top: 0, left: 0 },
  });
  const store = root.render(<primitive object={points} />);
  let active: Host | null = null,
    interactive: Host | null = null,
    glyph = "",
    shown = false,
    started = 0,
    signature = "",
    lastTime = 0,
    force = 0,
    live = true;
  let lastX = 0,
    lastY = 0,
    lastMove = 0;
  const visible = new Set<Host>();
  const hosts = Array.from(document.querySelectorAll<Host>("[data-field]"));
  const proof = document.querySelector<Host>("[data-field=ambient]");
  const contact = document.querySelector<Host>("[data-field=glyph]");
  const plot = document.querySelector<Host>("[data-field=plot]");
  function choose() {
    if (interactive && visible.has(interactive)) return interactive;
    if (visible.has(name!)) return name;
    if (
      plot &&
      visible.has(plot) &&
      JSON.parse(plot.dataset.values || "[]").length
    )
      return plot;
    if (proof && visible.has(proof)) return proof;
    if (contact && visible.has(contact)) return contact;
    return null;
  }
  function update() {
    if (!live) return;
    const host = choose();
    if (!host) {
      active?.removeAttribute("data-field-active");
      canvas.remove();
      active = null;
      shown = false;
      signature = "";
      return;
    }
    const rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const label =
      host.dataset.field === "name"
        ? "Kriish Tiwari"
        : host.dataset.field === "glyph"
          ? glyph
          : host.dataset.label || "";
    const next = [
      host.dataset.field,
      label,
      host.dataset.values,
      Math.round(rect.width),
      Math.round(rect.height),
    ].join("|");
    if (host === active && next === signature) return;
    active?.removeAttribute("data-field-active");
    active = host;
    signature = next;
    host.append(canvas);
    const w = rect.width,
      h = rect.height;
    store.getState().setSize(w, h);
    renderer.setSize(w, h, false);
    const previous = u.morph.value;
    for (let i = 0; i < source.array.length; i++)
      source.array[i] += (target.array[i] - source.array[i]) * previous;
    target.array.set(positions(host, label, w, h, count));
    target.needsUpdate = true;
    source.needsUpdate = true;
    u.aspect.value = w / h;
    u.ambient.value = label || host === plot ? 0 : 1;
    u.dotSize.value =
      (host === name
        ? Math.max(1.2, Math.min(3.4, w / 480))
        : host === plot
          ? 1.7
          : 1.4) * dpr;
    started = performance.now();
    u.morph.value = 0;
    shown = true;
    canvas.dataset.target = label || host.dataset.field || "";
    force = 0;
    u.cursor.value.set(-4, -4);
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) visible.add(e.target as Host);
      else visible.delete(e.target as Host);
    }
    update();
  });
  hosts.forEach((h) => io.observe(h));
  const resize = new ResizeObserver(update);
  hosts.forEach((h) => resize.observe(h));
  function select(e: Event) {
    const el = e.target instanceof Element ? e.target : null;
    interactive =
      el?.closest(".receipt")?.querySelector<Host>("[data-field=number]") ||
      null;
    const link = el?.closest("#contact [data-glyph],#contact .copy");
    glyph = link?.getAttribute("data-glyph") || (link ? "@" : "");
    if (link) interactive = contact;
    update();
  }
  function release(e: Event) {
    const next = (e as FocusEvent).relatedTarget;
    if (next instanceof Element) select({ target: next } as unknown as Event);
    else {
      interactive = null;
      glyph = "";
      update();
    }
  }
  function move(e: PointerEvent) {
    if (
      !active ||
      !shown ||
      (e.pointerType === "touch" && e.type !== "pointerdown")
    )
      return;
    const rect = active.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
      return;
    const now = performance.now();
    const speed = lastMove
      ? Math.hypot(e.clientX - lastX, e.clientY - lastY) /
        Math.max(8, now - lastMove)
      : 0;
    force = Math.min(1.5, e.type === "pointerdown" ? 1.2 : 0.45 + speed * 0.7);
    lastMove = now;
    lastX = e.clientX;
    lastY = e.clientY;
    u.cursor.value.set(
      (2 * (e.clientX - rect.left)) / rect.width - 1,
      1 - (2 * (e.clientY - rect.top)) / rect.height,
    );
  }
  let lastPalette = "";
  function tick(time: number) {
    if (document.hidden || !shown || !active || !live) return;
    const now = performance.now();
    const fade = Math.min(1, (now - started) / 900);
    const previousMorph = u.morph.value;
    const previousForce = u.power.value;
    u.morph.value = 1 - Math.pow(1 - fade, 4);
    u.clockTime.value = time;
    force *= Math.exp(-Math.min(0.1, Math.max(0, time - lastTime)) * 3.8);
    lastTime = time;
    u.power.value = force;
    u.arcade.value = document.documentElement.hasAttribute("data-arcade")
      ? 1
      : 0;
    const light =
      active === plot ||
      document.documentElement.hasAttribute("data-paper") ||
      document.documentElement.dataset.researchTheme === "light";
    const palette = String(light) + u.arcade.value;
    if (
      previousMorph === 1 &&
      fade === 1 &&
      previousForce < 0.006 &&
      force < 0.006 &&
      !u.ambient.value &&
      palette === lastPalette &&
      active.hasAttribute("data-field-active")
    )
      return;
    lastPalette = palette;
    u.ink.value.setRGB(
      ...((light ? [0.09, 0.09, 0.08] : [0.92, 0.91, 0.89]) as [
        number,
        number,
        number,
      ]),
    );
    store.getState().advance(time, true);
    if (
      !active.hasAttribute("data-field-active") &&
      store.getState().scene.children.length
    )
      active.dataset.fieldActive = "true";
  }
  function lost(e: Event) {
    e.preventDefault();
    shown = false;
    active?.removeAttribute("data-field-active");
    canvas.remove();
  }
  canvas.addEventListener("webglcontextlost", lost);
  document.addEventListener("pointerover", select);
  document.addEventListener("pointerout", release);
  document.addEventListener("focusin", select);
  document.addEventListener("focusout", release);
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerdown", move);
  window.addEventListener("signal-plot", update);
  gsap.ticker.add(tick);
  return () => {
    live = false;
    gsap.ticker.remove(tick);
    io.disconnect();
    resize.disconnect();
    window.removeEventListener("signal-plot", update);
    document.removeEventListener("pointerover", select);
    document.removeEventListener("pointerout", release);
    document.removeEventListener("focusin", select);
    document.removeEventListener("focusout", release);
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerdown", move);
    canvas.removeEventListener("webglcontextlost", lost);
    active?.removeAttribute("data-field-active");
    canvas.remove();
    root.unmount();
    geo.dispose();
    material.dispose();
    renderer.dispose();
    context.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
