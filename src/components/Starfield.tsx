function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const rand = seededRandom(20260711);

const stars = Array.from({ length: 90 }, (_, i) => ({
  top: rand() * 100,
  left: rand() * 100,
  size: rand() < 0.82 ? 1 : rand() < 0.9 ? 1.6 : 2.2,
  delay: rand() * 6,
  duration: 3 + rand() * 4,
  key: i,
}));

export function Starfield() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div
        className="absolute -top-1/3 left-1/4 h-[60vw] w-[60vw] max-w-[900px] max-h-[900px] rounded-full opacity-30 blur-[120px]"
        style={{ background: "radial-gradient(circle, #4f7dff 0%, transparent 70%)", animation: "drift 22s ease-in-out infinite" }}
      />
      <div
        className="absolute top-1/3 -right-1/4 h-[55vw] w-[55vw] max-w-[800px] max-h-[800px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)", animation: "drift 26s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[45vw] w-[45vw] max-w-[650px] max-h-[650px] rounded-full opacity-20 blur-[110px]"
        style={{ background: "radial-gradient(circle, #35e0d0 0%, transparent 70%)", animation: "drift 30s ease-in-out infinite" }}
      />
      {stars.map((s) => (
        <span
          key={s.key}
          className="absolute rounded-full bg-white"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
