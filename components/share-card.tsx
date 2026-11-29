import { ImageResponse } from "next/og";
const letters: Record<string, string[]> = {
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
};
function NameMatrix() {
  return (
    <div
      style={{ display: "flex", position: "relative", width: 1014, height: 98 }}
    >
      {Array.from("KRIISH TIWARI").flatMap(
        (letter, index) =>
          letters[letter]?.flatMap((row, y) =>
            Array.from(row).map((pixel, x) =>
              pixel === "1" ? (
                <div
                  key={index + "-" + y + "-" + x}
                  style={{
                    position: "absolute",
                    left: 3 + index * 78 + x * 13,
                    top: 3 + y * 13,
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    background: "#edebe6",
                  }}
                />
              ) : null,
            ),
          ) ?? [],
      )}
    </div>
  );
}
export function shareCard(title: string, subtitle: string) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        width: "100%",
        height: "100%",
        background: "#0a0a0b",
        color: "#edebe6",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          fontSize: 23,
          letterSpacing: 3,
        }}
      >
        <span
          style={{
            width: 15,
            height: 15,
            borderRadius: 8,
            background: "#ff4f1a",
          }}
        />
        SIGNAL / PORTFOLIO
      </div>
      <NameMatrix />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          borderTop: "1px solid #505052",
          paddingTop: 32,
          gap: 16,
        }}
      >
        <div style={{ fontSize: 63, letterSpacing: -3 }}>{title}</div>
        <div style={{ fontSize: 27, color: "#b6b4ae" }}>{subtitle}</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
