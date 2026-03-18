import { Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import type { LocalQuestion } from "../data/questions";
import { CATEGORY_EMOJIS, CATEGORY_LABELS } from "../data/questions";
import { useActor } from "../hooks/useActor";
import type { GameDifficulty, PlayerAnswer } from "../types/game";

interface ResultsScreenProps {
  questions: LocalQuestion[];
  answers: PlayerAnswer[];
  score: number;
  totalQuestions: number;
  difficulty: GameDifficulty;
  infinityMode: boolean;
  playerName: string;
  streak: number;
  onPlayAgain: () => void;
  onViewLeaderboard: () => void;
}

function getPerformanceMessage(pct: number): {
  message: string;
  emoji: string;
  color: string;
} {
  if (pct >= 90)
    return { message: "Music Legend!", emoji: "🏆", color: "neon-text-yellow" };
  if (pct >= 70)
    return { message: "Almost Perfect!", emoji: "🌟", color: "neon-text-cyan" };
  if (pct >= 50)
    return { message: "Pretty Good!", emoji: "🎵", color: "neon-text-green" };
  if (pct >= 30)
    return {
      message: "Keep Practicing!",
      emoji: "🎸",
      color: "neon-text-pink",
    };
  return { message: "Try Again!", emoji: "🎤", color: "neon-text-pink" };
}

export function ResultsScreen({
  questions,
  answers,
  score,
  totalQuestions,
  difficulty,
  infinityMode,
  playerName,
  streak,
  onPlayAgain,
  onViewLeaderboard,
}: ResultsScreenProps) {
  const { actor } = useActor();
  const pct =
    totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  const perf = getPerformanceMessage(pct);

  const answerMap = new Map(answers.map((a) => [a.questionId, a]));

  // Submit score on mount if player name is provided
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally run only on mount
  useEffect(() => {
    if (!actor || !playerName.trim()) return;
    actor
      .submitScore(
        playerName.trim(),
        BigInt(score),
        BigInt(streak),
        infinityMode ? "infinity" : difficulty,
      )
      .catch((e) => console.warn("Failed to submit score", e));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 py-8 relative z-10">
      {/* Score hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
        className="text-center mb-8 w-full max-w-2xl"
      >
        <div
          className={`text-3xl md:text-5xl mb-3 font-display font-black uppercase tracking-tight ${perf.color}`}
        >
          {perf.emoji} {perf.message}
        </div>
        <div className="neon-card rounded-2xl px-8 py-5 inline-block mb-4">
          <div
            className="text-xs uppercase tracking-widest font-body mb-1"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            {infinityMode ? "Questions Answered" : "Final Score"}
          </div>
          {infinityMode ? (
            <div className="text-5xl font-black font-display neon-text-cyan">
              {totalQuestions}
              <span
                className="text-xl ml-2"
                style={{ color: "oklch(0.62 0.05 240)" }}
              >
                answered
              </span>
            </div>
          ) : (
            <div className="text-6xl font-black font-display neon-text-cyan">
              {score}
              <span
                className="text-2xl"
                style={{ color: "oklch(0.62 0.05 240)" }}
              >
                /{totalQuestions}
              </span>
            </div>
          )}
          <div
            className="text-lg font-bold font-display mt-1"
            style={{ color: "oklch(0.87 0.19 85)" }}
          >
            {infinityMode
              ? `${score} correct · ${pct}% accuracy`
              : `${pct}% Correct`}
          </div>
          {streak > 0 && (
            <div
              className="text-sm font-body mt-1"
              style={{ color: "oklch(0.65 0.29 328)" }}
            >
              🔥 Best streak: {streak}
            </div>
          )}
        </div>

        <div className="flex gap-4 justify-center mb-4">
          <div
            className="px-4 py-2 rounded-full border text-sm font-semibold font-body uppercase tracking-widest"
            style={{
              borderColor: "oklch(0.87 0.14 205 / 0.5)",
              color: "oklch(0.87 0.14 205)",
              background: "oklch(0.87 0.14 205 / 0.1)",
            }}
          >
            {infinityMode ? "∞ infinity" : `${difficulty} mode`}
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          <motion.button
            data-ocid="results.play_again.primary_button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onPlayAgain}
            className="neon-btn-primary px-8 py-4 rounded-xl font-black text-lg uppercase tracking-widest font-display"
          >
            🎮 Play Again
          </motion.button>

          <motion.button
            data-ocid="results.leaderboard.button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewLeaderboard}
            className="px-8 py-4 rounded-xl font-black text-lg uppercase tracking-widest font-display border-2 flex items-center gap-2 transition-all duration-200"
            style={{
              borderColor: "oklch(0.87 0.19 85 / 0.7)",
              color: "oklch(0.87 0.19 85)",
              background: "oklch(0.87 0.19 85 / 0.1)",
            }}
          >
            <Trophy size={20} />
            Leaderboard
          </motion.button>
        </div>
      </motion.div>

      {/* Question review list */}
      {questions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          <h3
            className="text-sm uppercase tracking-widest font-semibold font-body mb-4"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            Question Review
          </h3>
          <div className="flex flex-col gap-4" data-ocid="results.review.list">
            {questions.map((q, i) => {
              const answer = answerMap.get(q.id);
              const isCorrect = answer?.isCorrect ?? false;
              const timedOut = answer?.selectedOption === -1;

              return (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  data-ocid={`results.review.item.${i + 1}`}
                  className="neon-card rounded-xl p-4"
                  style={{
                    borderColor: isCorrect
                      ? "oklch(0.86 0.22 162 / 0.5)"
                      : "oklch(0.65 0.29 328 / 0.5)",
                    boxShadow: isCorrect
                      ? "0 0 10px oklch(0.86 0.22 162 / 0.1)"
                      : "0 0 10px oklch(0.65 0.29 328 / 0.1)",
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black"
                      style={{
                        background: isCorrect
                          ? "oklch(0.86 0.22 162 / 0.2)"
                          : "oklch(0.65 0.29 328 / 0.2)",
                        color: isCorrect
                          ? "oklch(0.86 0.22 162)"
                          : "oklch(0.65 0.29 328)",
                        border: `1.5px solid ${
                          isCorrect
                            ? "oklch(0.86 0.22 162 / 0.6)"
                            : "oklch(0.65 0.29 328 / 0.6)"
                        }`,
                      }}
                    >
                      {isCorrect ? "✓" : "✗"}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">
                          {CATEGORY_EMOJIS[q.category]}
                        </span>
                        <span
                          className="text-xs font-body"
                          style={{ color: "oklch(0.62 0.05 240)" }}
                        >
                          {CATEGORY_LABELS[q.category]}
                        </span>
                      </div>
                      <p
                        className="text-sm font-medium font-body mb-2"
                        style={{ color: "oklch(0.88 0.01 240)" }}
                      >
                        {q.text}
                      </p>
                      <div className="flex flex-col gap-1">
                        <div
                          className="text-sm font-semibold font-body"
                          style={{ color: "oklch(0.86 0.22 162)" }}
                        >
                          ✓ {q.options[q.correctAnswer]}
                        </div>
                        {!isCorrect &&
                          answer &&
                          answer.selectedOption !== -1 && (
                            <div
                              className="text-sm font-body"
                              style={{ color: "oklch(0.65 0.29 328)" }}
                            >
                              ✗ Your answer: {q.options[answer.selectedOption]}
                            </div>
                          )}
                        {timedOut && (
                          <div
                            className="text-sm font-body"
                            style={{ color: "oklch(0.62 0.05 240)" }}
                          >
                            ⏱ Time ran out
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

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
