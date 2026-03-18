import { ArrowLeft, Flame, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { LeaderboardEntry } from "../backend.d";
import { useActor } from "../hooks/useActor";

interface LeaderboardScreenProps {
  onBack: () => void;
}

const RANK_STYLES: Record<
  number,
  { bg: string; border: string; text: string; label: string }
> = {
  1: {
    bg: "oklch(0.87 0.19 85 / 0.15)",
    border: "oklch(0.87 0.19 85 / 0.7)",
    text: "oklch(0.87 0.19 85)",
    label: "🥇",
  },
  2: {
    bg: "oklch(0.75 0.03 240 / 0.15)",
    border: "oklch(0.75 0.03 240 / 0.7)",
    text: "oklch(0.80 0.03 240)",
    label: "🥈",
  },
  3: {
    bg: "oklch(0.65 0.12 50 / 0.15)",
    border: "oklch(0.65 0.12 50 / 0.7)",
    text: "oklch(0.72 0.12 50)",
    label: "🥉",
  },
};

const DIFF_COLORS: Record<string, string> = {
  easy: "oklch(0.86 0.22 162)",
  medium: "oklch(0.87 0.19 85)",
  hard: "oklch(0.65 0.29 328)",
  infinity: "oklch(0.87 0.14 205)",
};

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const color = DIFF_COLORS[difficulty.toLowerCase()] ?? "oklch(0.62 0.05 240)";
  const base = color.slice(0, -1);
  const bgColor = `${base} / 0.15)`;
  const borderColor = `${base} / 0.5)`;
  return (
    <span
      className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-full font-display"
      style={{
        color,
        background: bgColor,
        border: `1px solid ${borderColor}`,
      }}
    >
      {difficulty}
    </span>
  );
}

export function LeaderboardScreen({ onBack }: LeaderboardScreenProps) {
  const { actor, isFetching } = useActor();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isFetching || !actor) return;
    setLoading(true);
    actor
      .getLeaderboard(BigInt(20))
      .then((data) => {
        setEntries(data);
        setLoading(false);
      })
      .catch((e) => {
        console.error("Failed to fetch leaderboard", e);
        setError("Could not load leaderboard. Please try again.");
        setLoading(false);
      });
  }, [actor, isFetching]);

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8 relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl mb-8"
      >
        <button
          type="button"
          data-ocid="leaderboard.back.button"
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-body font-semibold mb-6 transition-opacity hover:opacity-70"
          style={{ color: "oklch(0.62 0.05 240)" }}
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>

        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Trophy size={36} style={{ color: "oklch(0.87 0.19 85)" }} />
            <h1
              className="text-4xl md:text-5xl font-black uppercase tracking-tight gradient-title font-display"
              style={{ letterSpacing: "-0.02em" }}
            >
              Leaderboard
            </h1>
          </div>
          <p
            className="text-sm font-body"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            Top players — BeatBlaze Global Rankings
          </p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="w-full max-w-2xl">
        {loading && (
          <motion.div
            data-ocid="leaderboard.loading_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col gap-3"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton rows
                key={i}
                className="neon-card rounded-xl p-4 animate-pulse"
                style={{ height: 64 }}
              />
            ))}
          </motion.div>
        )}

        {!loading && error && (
          <motion.div
            data-ocid="leaderboard.error_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="neon-card rounded-xl p-8 text-center"
            style={{ borderColor: "oklch(0.65 0.29 328 / 0.5)" }}
          >
            <p
              className="text-lg font-body"
              style={{ color: "oklch(0.65 0.29 328)" }}
            >
              ⚠️ {error}
            </p>
          </motion.div>
        )}

        {!loading && !error && entries.length === 0 && (
          <motion.div
            data-ocid="leaderboard.empty_state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="neon-card rounded-xl p-12 text-center"
          >
            <div className="text-5xl mb-4">🏆</div>
            <p
              className="text-xl font-black font-display uppercase tracking-wider mb-2"
              style={{ color: "oklch(0.87 0.14 205)" }}
            >
              No scores yet!
            </p>
            <p
              className="text-sm font-body"
              style={{ color: "oklch(0.62 0.05 240)" }}
            >
              Be the first to claim the top spot. Play a game and submit your
              score.
            </p>
          </motion.div>
        )}

        {!loading && !error && entries.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            {entries.map((entry, i) => {
              const rank = i + 1;
              const rankStyle = RANK_STYLES[rank];
              return (
                <motion.div
                  key={`${entry.playerName}-${Number(entry.timestamp)}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                  data-ocid={`leaderboard.item.${rank}`}
                  className="neon-card rounded-xl p-4"
                  style={{
                    background: rankStyle ? rankStyle.bg : undefined,
                    borderColor: rankStyle
                      ? rankStyle.border
                      : "oklch(0.87 0.14 205 / 0.2)",
                    boxShadow: rankStyle
                      ? `0 0 16px ${rankStyle.border}`
                      : undefined,
                  }}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank */}
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-black text-lg font-display"
                      style={{
                        background: rankStyle
                          ? rankStyle.bg
                          : "oklch(0.87 0.14 205 / 0.08)",
                        color: rankStyle
                          ? rankStyle.text
                          : "oklch(0.62 0.05 240)",
                        border: `2px solid ${
                          rankStyle
                            ? rankStyle.border
                            : "oklch(0.87 0.14 205 / 0.2)"
                        }`,
                      }}
                    >
                      {rankStyle ? rankStyle.label : `#${rank}`}
                    </div>

                    {/* Player info */}
                    <div className="flex-1 min-w-0">
                      <div
                        className="font-black font-display text-base truncate"
                        style={{
                          color: rankStyle
                            ? rankStyle.text
                            : "oklch(0.88 0.01 240)",
                        }}
                      >
                        {entry.playerName}
                      </div>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <DifficultyBadge difficulty={entry.difficulty} />
                        <span
                          className="flex items-center gap-1 text-xs font-body"
                          style={{ color: "oklch(0.65 0.29 328)" }}
                        >
                          <Flame size={12} />
                          {Number(entry.streak)} streak
                        </span>
                      </div>
                    </div>

                    {/* Score */}
                    <div className="flex-shrink-0 text-right">
                      <div
                        className="text-2xl font-black font-display"
                        style={{
                          color: rankStyle
                            ? rankStyle.text
                            : "oklch(0.87 0.14 205)",
                        }}
                      >
                        {Number(entry.score)}
                      </div>
                      <div
                        className="text-xs font-body"
                        style={{ color: "oklch(0.62 0.05 240)" }}
                      >
                        pts
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-10 text-center pb-6">
        <p
          className="text-xs font-body"
          style={{ color: "oklch(0.45 0.04 240)" }}
        >
          © {new Date().getFullYear()}. Built with{" "}
          <span style={{ color: "oklch(0.65 0.29 328)" }}>♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: "oklch(0.87 0.14 205)" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
