const NOTES = [
  {
    symbol: "♪",
    x: 5,
    y: 10,
    delay: 0,
    size: "text-4xl",
    speed: "animate-float-note",
    colorIdx: 0,
    id: "n1",
  },
  {
    symbol: "♫",
    x: 15,
    y: 60,
    delay: 1,
    size: "text-2xl",
    speed: "animate-float-slow",
    colorIdx: 1,
    id: "n2",
  },
  {
    symbol: "♩",
    x: 80,
    y: 20,
    delay: 2,
    size: "text-5xl",
    speed: "animate-float-note",
    colorIdx: 2,
    id: "n3",
  },
  {
    symbol: "♬",
    x: 90,
    y: 70,
    delay: 0.5,
    size: "text-3xl",
    speed: "animate-float-slow",
    colorIdx: 0,
    id: "n4",
  },
  {
    symbol: "♪",
    x: 45,
    y: 85,
    delay: 1.5,
    size: "text-2xl",
    speed: "animate-float-note",
    colorIdx: 1,
    id: "n5",
  },
  {
    symbol: "♫",
    x: 70,
    y: 5,
    delay: 3,
    size: "text-4xl",
    speed: "animate-float-slow",
    colorIdx: 2,
    id: "n6",
  },
  {
    symbol: "♩",
    x: 25,
    y: 40,
    delay: 2.5,
    size: "text-xl",
    speed: "animate-float-note",
    colorIdx: 0,
    id: "n7",
  },
  {
    symbol: "♬",
    x: 60,
    y: 50,
    delay: 0.8,
    size: "text-3xl",
    speed: "animate-float-slow",
    colorIdx: 1,
    id: "n8",
  },
];

const NOTE_COLORS = [
  "oklch(0.87 0.14 205 / 0.15)",
  "oklch(0.65 0.29 328 / 0.15)",
  "oklch(0.5 0.29 293 / 0.15)",
];

const WAVE_BARS = Array.from({ length: 40 }, (_, i) => ({
  id: `w${i}`,
  height: `${20 + Math.abs(Math.sin(i * 0.4)) * 60}%`,
  color: i % 2 === 0 ? "oklch(0.87 0.14 205)" : "oklch(0.65 0.29 328)",
}));

export function FloatingNotes() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {NOTES.map((note) => (
        <div
          key={note.id}
          className={`absolute ${note.size} ${note.speed} select-none`}
          style={{
            left: `${note.x}%`,
            top: `${note.y}%`,
            animationDelay: `${note.delay}s`,
            color: NOTE_COLORS[note.colorIdx],
          }}
        >
          {note.symbol}
        </div>
      ))}

      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-0.5 h-20 px-4 opacity-20">
        {WAVE_BARS.map((bar) => (
          <div
            key={bar.id}
            className="w-1.5 rounded-t-full flex-shrink-0"
            style={{ height: bar.height, backgroundColor: bar.color }}
          />
        ))}
      </div>

      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, oklch(0.5 0.29 293) 0%, transparent 70%)",
          transform: "translate(-30%, -30%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.29 328) 0%, transparent 70%)",
          transform: "translate(30%, 30%)",
        }}
      />
    </div>
  );
}
