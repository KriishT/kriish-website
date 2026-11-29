export default function Contours() {
  return (
    <svg
      className="archaeology-contours"
      viewBox="0 0 400 180"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {Array.from({ length: 21 }, (_, line) => {
        const radius = 12 + line * 7;
        const points = Array.from({ length: 65 }, (_, i) => {
          const a = (i * Math.PI) / 32;
          const distortion =
            1 +
            0.11 * Math.sin(3 * a + 0.7) +
            0.075 * Math.cos(5 * a - line * 0.045) +
            0.08 * Math.sin(2 * a + 1.4);
          const x = 312 + Math.cos(a) * radius * distortion * 1.58;
          const y = 30 + Math.sin(a) * radius * distortion * 0.79;
          return x.toFixed(1) + "," + y.toFixed(1);
        });
        return (
          <polygon
            key={line}
            points={points.join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth={line % 5 === 0 ? 1.2 : 0.7}
          />
        );
      })}
    </svg>
  );
}
