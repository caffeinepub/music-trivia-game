import { Trophy } from "lucide-react";
import { motion } from "motion/react";
import { CATEGORY_EMOJIS, CATEGORY_LABELS } from "../data/questions";
import type { QuestionCategory } from "../data/questions";
import type { GameCategory, GameDifficulty } from "../types/game";

interface HomeScreenProps {
  difficulty: GameDifficulty;
  category: GameCategory;
  infinityMode: boolean;
  playerName: string;
  onDifficultyChange: (d: GameDifficulty) => void;
  onCategoryChange: (c: GameCategory) => void;
  onInfinityModeChange: (v: boolean) => void;
  onPlayerNameChange: (name: string) => void;
  onStart: () => void;
  onViewLeaderboard: () => void;
}

const DIFF_CONFIG: Record<
  GameDifficulty,
  { label: string; className: string; activeClass: string }
> = {
  easy: {
    label: "Easy",
    className: "border-neon-green text-neon-green hover:bg-neon-green/10",
    activeClass: "bg-neon-green/20 border-neon-green text-neon-green",
  },
  medium: {
    label: "Medium",
    className: "border-neon-yellow text-neon-yellow hover:bg-neon-yellow/10",
    activeClass: "bg-neon-yellow/20 border-neon-yellow text-neon-yellow",
  },
  hard: {
    label: "Hard",
    className: "border-neon-pink text-neon-pink hover:bg-neon-pink/10",
    activeClass: "bg-neon-pink/20 border-neon-pink text-neon-pink",
  },
};

const ALL_CATEGORIES: (QuestionCategory | "all")[] = [
  "all",
  "singers",
  "songTitles",
  "lyrics",
  "albums",
  "genres",
  "funFacts",
];

export function HomeScreen({
  difficulty,
  category,
  infinityMode,
  playerName,
  onDifficultyChange,
  onCategoryChange,
  onInfinityModeChange,
  onPlayerNameChange,
  onStart,
  onViewLeaderboard,
}: HomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10">
      {/* Hero title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="text-4xl md:text-5xl">🎵</span>
          <h1
            className="text-5xl md:text-7xl font-black uppercase tracking-tight gradient-title font-display"
            style={{ letterSpacing: "-0.02em" }}
          >
            BeatBlaze
          </h1>
          <span className="text-4xl md:text-5xl">🔥</span>
        </div>
        {/* HYBE MUSIC subheading */}
        <p
          className="text-xs uppercase tracking-[0.3em] font-bold font-display mb-1"
          style={{ color: "oklch(0.87 0.14 205)" }}
        >
          HYBE MUSIC
        </p>
        <p
          className="text-sm md:text-base font-body"
          style={{ color: "oklch(0.62 0.05 240)" }}
        >
          The Ultimate Music Trivia Challenge
        </p>
      </motion.div>

      {/* Game card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="neon-card rounded-2xl p-6 w-full max-w-lg"
      >
        {/* Player Name Input */}
        <div className="mb-6">
          <label
            htmlFor="player-name"
            className="block text-xs uppercase tracking-widest font-semibold mb-2 font-body"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            Your Name
          </label>
          <input
            id="player-name"
            data-ocid="home.player_name.input"
            type="text"
            value={playerName}
            onChange={(e) => onPlayerNameChange(e.target.value)}
            placeholder="Enter your name for the leaderboard…"
            maxLength={30}
            className="w-full py-2.5 px-4 rounded-xl border-2 font-body text-sm transition-all duration-200 outline-none"
            style={{
              background: "oklch(0.18 0.03 268)",
              borderColor: playerName
                ? "oklch(0.87 0.14 205 / 0.7)"
                : "oklch(0.30 0.04 268)",
              color: "oklch(0.88 0.01 240)",
              boxShadow: playerName
                ? "0 0 12px oklch(0.87 0.14 205 / 0.25)"
                : "none",
            }}
          />
        </div>

        {/* Infinity Mode Toggle */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => onInfinityModeChange(!infinityMode)}
            className={`w-full flex items-center justify-between py-3 px-4 rounded-xl border-2 transition-all duration-200 ${
              infinityMode
                ? "border-neon-cyan bg-neon-cyan/15 text-neon-cyan"
                : "border-border text-muted-foreground hover:border-neon-cyan/50"
            }`}
            style={{
              boxShadow: infinityMode
                ? "0 0 18px oklch(0.87 0.14 205 / 0.35)"
                : "none",
            }}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">∞</span>
              <div className="text-left">
                <div className="font-black uppercase tracking-widest text-sm font-display">
                  Infinity Mode
                </div>
                <div
                  className="text-xs font-body"
                  style={{
                    color: infinityMode
                      ? "oklch(0.87 0.14 205 / 0.8)"
                      : "oklch(0.62 0.05 240)",
                  }}
                >
                  Endless questions — play until you stop
                </div>
              </div>
            </div>
            <div
              className={`w-11 h-6 rounded-full relative transition-all duration-200 ${
                infinityMode ? "bg-neon-cyan/80" : "bg-white/10"
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all duration-200 ${
                  infinityMode ? "left-5" : "left-0.5"
                }`}
              />
            </div>
          </button>
        </div>

        {/* Difficulty — hidden in infinity mode */}
        {!infinityMode && (
          <div className="mb-6">
            <h2
              className="text-xs uppercase tracking-widest font-semibold mb-3 font-body"
              style={{ color: "oklch(0.62 0.05 240)" }}
            >
              Select Difficulty
            </h2>
            <div
              className="flex gap-3"
              role="radiogroup"
              aria-label="Difficulty"
            >
              {(Object.keys(DIFF_CONFIG) as GameDifficulty[]).map((d) => (
                <button
                  type="button"
                  key={d}
                  data-ocid={`difficulty.${d}.button`}
                  onClick={() => onDifficultyChange(d)}
                  className={`flex-1 py-2.5 px-3 rounded-xl border-2 font-bold uppercase text-xs tracking-widest font-display transition-all duration-200 ${
                    difficulty === d
                      ? `${DIFF_CONFIG[d].activeClass} scale-105`
                      : `${DIFF_CONFIG[d].className} opacity-60`
                  }`}
                  style={{
                    boxShadow:
                      difficulty === d
                        ? d === "easy"
                          ? "0 0 15px oklch(0.86 0.22 162 / 0.4)"
                          : d === "medium"
                            ? "0 0 15px oklch(0.87 0.19 85 / 0.4)"
                            : "0 0 15px oklch(0.65 0.29 328 / 0.4)"
                        : "none",
                  }}
                >
                  {DIFF_CONFIG[d].label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Category */}
        <div className="mb-6">
          <h2
            className="text-xs uppercase tracking-widest font-semibold mb-3 font-body"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            Category
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {ALL_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                data-ocid={`category.${cat}.button`}
                onClick={() => onCategoryChange(cat as GameCategory)}
                className={`flex items-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium font-body transition-all duration-200 ${
                  category === cat
                    ? "border-neon-cyan bg-neon-cyan/15 text-neon-cyan"
                    : "border-border text-muted-foreground hover:border-neon-cyan/50 hover:text-foreground"
                }`}
                style={{
                  boxShadow:
                    category === cat
                      ? "0 0 10px oklch(0.87 0.14 205 / 0.3)"
                      : "none",
                }}
              >
                <span className="text-sm">{CATEGORY_EMOJIS[cat]}</span>
                <span className="truncate">{CATEGORY_LABELS[cat]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Start button */}
        <motion.button
          type="button"
          data-ocid="home.start.primary_button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="w-full py-4 rounded-xl font-black text-lg uppercase tracking-widest font-display neon-btn-primary mb-3"
        >
          {infinityMode ? "∞ Start Infinity" : "🎮 Start Playing"}
        </motion.button>

        {/* Leaderboard button */}
        <motion.button
          type="button"
          data-ocid="home.leaderboard.button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onViewLeaderboard}
          className="w-full py-3 rounded-xl font-bold text-sm uppercase tracking-widest font-display flex items-center justify-center gap-2 border-2 transition-all duration-200"
          style={{
            borderColor: "oklch(0.87 0.19 85 / 0.6)",
            color: "oklch(0.87 0.19 85)",
            background: "oklch(0.87 0.19 85 / 0.08)",
          }}
        >
          <Trophy size={16} />
          View Leaderboard
        </motion.button>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-6 flex gap-6 text-center"
      >
        {[
          {
            label: "Questions",
            value: infinityMode ? "∞" : "10",
            color: "neon-text-cyan",
          },
          { label: "Categories", value: "6", color: "neon-text-pink" },
          { label: "Artists", value: "50+", color: "neon-text-yellow" },
        ].map((stat) => (
          <div key={stat.label}>
            <div className={`text-2xl font-black font-display ${stat.color}`}>
              {stat.value}
            </div>
            <div
              className="text-xs font-body"
              style={{ color: "oklch(0.62 0.05 240)" }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
