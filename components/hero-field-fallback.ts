type Dot = { x: number; y: number; travel: number };

export function mountHeroFallback(
  heading: HTMLElement,
  onSettled?: () => void,
) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const mask = document.createElement("canvas");
  const text = mask.getContext("2d", { willReadFrequently: true });
  if (!context || !text) return () => {};

  canvas.className = "signal-canvas";
  canvas.dataset.renderer = "canvas2d";
  canvas.setAttribute("aria-hidden", "true");
  const labelElement = heading.querySelector("[data-particle-copy]") ?? heading;
  const label = labelElement.textContent ?? "";
  heading.append(canvas);
  const dots: Dot[] = [];
  let width = 0,
    height = 0,
    spacing = 4,
    frame = 0;
  let cursorX = -200,
    cursorY = -200,
    force = 0,
    previous = 0;

  function paint(time: number) {
    frame = 0;
    if (document.hidden) return;
    force *= Math.exp(-Math.min(50, time - previous) / 205);
    previous = time;
    context!.clearRect(0, 0, width, height);
    const reach = Math.max(25, height * 0.45);
    const ink =
      getComputedStyle(heading).getPropertyValue("--ink").trim() || "#edebe6";
    for (const dot of dots) {
      const dx = dot.x - cursorX,
        dy = dot.y - cursorY;
      const distance = Math.hypot(dx, dy);
      const heat = force * Math.max(0, 1 - distance / reach) ** 2;
      const shift = (reach * heat * dot.travel) / Math.max(1, distance);
      context!.fillStyle = heat > 0.1 ? "#ff915a" : ink;
      context!.beginPath();
      context!.arc(
        dot.x + dx * shift,
        dot.y + dy * shift,
        spacing * (0.27 + heat * 0.12),
        0,
        Math.PI * 2,
      );
      context!.fill();
    }
    if (dots.length) heading.dataset.fieldActive = "true";
    if (force > 0.01) frame = requestAnimationFrame(paint);
    else if (onSettled && cursorX !== -200) onSettled();
  }

  function resize() {
    const bounds = heading.getBoundingClientRect();
    width = Math.max(1, Math.round(bounds.width));
    height = Math.max(1, Math.round(bounds.height));
    const ratio = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    mask.width = width;
    mask.height = height;
    const style = getComputedStyle(heading);
    text!.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    text!.letterSpacing =
      style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
    text!.textBaseline = "middle";
    if (onSettled && labelElement.firstChild instanceof Text) {
      const node = labelElement.firstChild;
      const range = document.createRange();
      let line = "";
      let lineTop = 0,
        lineHeight = 0,
        lineLeft = 0;
      for (let i = 0; i < node.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        if (line && rect.top !== lineTop) {
          text!.fillText(
            line,
            lineLeft - bounds.left,
            lineTop - bounds.top + lineHeight / 2,
          );
          line = "";
        }
        if (!line) {
          lineTop = rect.top;
          lineLeft = rect.left;
          lineHeight = rect.height;
        }
        line += node.data[i];
      }
      if (line)
        text!.fillText(
          line,
          lineLeft - bounds.left,
          lineTop - bounds.top + lineHeight / 2,
        );
    } else {
      text!.fillText(label, 0, height / 2, width);
    }
    const pixels = text!.getImageData(0, 0, width, height).data;
    spacing = onSettled
      ? Math.max(2, Math.round(parseFloat(style.fontSize) / 19))
      : Math.max(3, Math.round(width / 180));
    dots.length = 0;
    for (let y = 1; y < height; y += spacing)
      for (let x = 1; x < width; x += spacing)
        if (pixels[(y * width + x) * 4 + 3] > 150)
          dots.push({ x, y, travel: dots.length % 5 === 0 ? 0.12 : 0.62 });
    cancelAnimationFrame(frame);
    previous = performance.now();
    paint(previous);
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "touch" && event.type !== "pointerdown") return;
    const bounds = heading.getBoundingClientRect();
    pulse(
      event.clientX - bounds.left,
      event.clientY - bounds.top,
      event.type === "pointerdown" ? 1.2 : 0.85,
    );
  }

  function pulse(x: number, y: number, strength: number) {
    cursorX = x;
    cursorY = y;
    force = strength;
    previous = performance.now();
    if (!frame) frame = requestAnimationFrame(paint);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(heading);
  heading.addEventListener("pointermove", move);
  heading.addEventListener("pointerdown", move);
  resize();
  if (onSettled) {
    const bounds = heading.getBoundingClientRect();
    const copyBounds = labelElement.getBoundingClientRect();
    pulse(
      copyBounds.left - bounds.left + copyBounds.width * 0.46,
      height * 0.55,
      1,
    );
  }
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    heading.removeEventListener("pointermove", move);
    heading.removeEventListener("pointerdown", move);
    heading.removeAttribute("data-field-active");
    canvas.remove();
  };
}
