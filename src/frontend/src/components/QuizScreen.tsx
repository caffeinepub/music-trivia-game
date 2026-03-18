import { AnimatePresence, motion } from "motion/react";
import { CATEGORY_EMOJIS, CATEGORY_LABELS } from "../data/questions";
import type { LocalQuestion } from "../data/questions";
import type { GameDifficulty, PlayerAnswer } from "../types/game";
import { TIMER_SECONDS } from "../types/game";

interface QuizScreenProps {
  question: LocalQuestion;
  questionIndex: number;
  totalQuestions: number;
  timeLeft: number;
  score: number;
  difficulty: GameDifficulty;
  selectedAnswer: number | null;
  showFeedback: boolean;
  answers: PlayerAnswer[];
  infinityMode: boolean;
  onSelectAnswer: (index: number) => void;
  onStopInfinity: () => void;
}

const OPTION_LABELS = ["A", "B", "C", "D"];

export function QuizScreen({
  question,
  questionIndex,
  timeLeft,
  score,
  difficulty,
  selectedAnswer,
  showFeedback,
  answers,
  infinityMode,
  onSelectAnswer,
  onStopInfinity,
}: QuizScreenProps) {
  const maxTime = TIMER_SECONDS[difficulty];
  const timerPct = (timeLeft / maxTime) * 100;
  const isUrgent = timeLeft <= 5;
  const streak = (() => {
    let s = 0;
    for (let i = answers.length - 1; i >= 0; i--) {
      if (answers[i].isCorrect) s++;
      else break;
    }
    return s;
  })();

  function getOptionClass(idx: number) {
    if (!showFeedback) return "";
    if (idx === question.correctAnswer) return "answer-correct";
    if (idx === selectedAnswer && idx !== question.correctAnswer)
      return "answer-wrong";
    if (selectedAnswer !== idx) return "answer-dimmed";
    return "";
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 py-6 relative z-10">
      {/* Top stats bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl mb-4 flex items-center justify-between"
      >
        <div className="text-center">
          <div
            className="text-xs uppercase tracking-widest font-body"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            Score
          </div>
          <div
            className="text-2xl font-black font-display neon-text-cyan"
            data-ocid="quiz.score.panel"
          >
            {score}
          </div>
        </div>

        <div className="text-center">
          <div
            className="text-xs uppercase tracking-widest font-body"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            Question
          </div>
          <div
            className="text-lg font-bold font-display"
            style={{ color: "oklch(0.85 0.02 240)" }}
          >
            {questionIndex + 1}
            {infinityMode ? (
              <span style={{ color: "oklch(0.87 0.14 205)" }}>∞</span>
            ) : null}
          </div>
        </div>

        <div className="text-center">
          <div
            className="text-xs uppercase tracking-widest font-body"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            Streak
          </div>
          <div className="text-2xl font-black font-display neon-text-yellow">
            {streak > 0 ? `${streak}🔥` : "0"}
          </div>
        </div>

        {/* Stop button for infinity mode */}
        {infinityMode && (
          <button
            type="button"
            onClick={onStopInfinity}
            className="px-3 py-1.5 rounded-lg border text-xs font-bold font-display uppercase tracking-widest transition-all duration-200 hover:bg-neon-pink/10"
            style={{
              borderColor: "oklch(0.65 0.29 328 / 0.6)",
              color: "oklch(0.65 0.29 328)",
            }}
          >
            Stop
          </button>
        )}
      </motion.div>

      {/* Timer bar */}
      <div className="w-full max-w-xl mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span
            className="text-xs uppercase tracking-widest font-body"
            style={{ color: "oklch(0.62 0.05 240)" }}
          >
            Time Left
          </span>
          <span
            className={`text-xl font-black font-display ${
              isUrgent ? "timer-urgent" : "neon-text-green"
            }`}
            data-ocid="quiz.timer.panel"
          >
            {timeLeft}s
          </span>
        </div>
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ background: "oklch(0.22 0.035 268)" }}
        >
          <motion.div
            className="h-full rounded-full progress-glow"
            style={{
              background: isUrgent
                ? "oklch(0.65 0.29 328)"
                : timerPct > 50
                  ? "oklch(0.86 0.22 162)"
                  : "oklch(0.87 0.19 85)",
            }}
            animate={{ width: `${timerPct}%` }}
            transition={{ duration: 0.3, ease: "linear" }}
          />
        </div>
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="neon-card rounded-2xl p-5 w-full max-w-xl"
        >
          {/* Category badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">
              {CATEGORY_EMOJIS[question.category]}
            </span>
            <span
              className="text-xs uppercase tracking-widest font-semibold font-body px-3 py-1 rounded-full border"
              style={{
                borderColor: "oklch(0.87 0.14 205 / 0.5)",
                color: "oklch(0.87 0.14 205)",
                background: "oklch(0.87 0.14 205 / 0.1)",
              }}
            >
              {CATEGORY_LABELS[question.category]}
            </span>
          </div>

          {/* Question text */}
          <h2
            className="text-lg font-bold font-body mb-5 leading-relaxed"
            style={{ color: "oklch(0.94 0.01 240)" }}
          >
            {question.text}
          </h2>

          {/* Answer options */}
          <div className="flex flex-col gap-2.5" data-ocid="quiz.answers.panel">
            {question.options.map((option, idx) => (
              <motion.button
                type="button"
                key={`${question.id}-option-${idx}`}
                data-ocid={`quiz.answer.button.${idx + 1}`}
                whileHover={!showFeedback ? { scale: 1.02 } : {}}
                whileTap={!showFeedback ? { scale: 0.98 } : {}}
                onClick={() => !showFeedback && onSelectAnswer(idx)}
                disabled={showFeedback}
                className={`flex items-center gap-3 w-full p-3 rounded-xl border text-left font-body transition-all duration-300 ${getOptionClass(idx)} ${
                  !showFeedback && selectedAnswer === null
                    ? "border-border hover:border-neon-cyan/60 hover:bg-neon-cyan/5 cursor-pointer"
                    : showFeedback
                      ? "cursor-default"
                      : "cursor-pointer"
                }`}
              >
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black font-display"
                  style={{
                    background:
                      idx % 2 === 0
                        ? "oklch(0.87 0.14 205 / 0.15)"
                        : "oklch(0.65 0.29 328 / 0.15)",
                    color:
                      idx % 2 === 0
                        ? "oklch(0.87 0.14 205)"
                        : "oklch(0.65 0.29 328)",
                    border: `1.5px solid ${
                      idx % 2 === 0
                        ? "oklch(0.87 0.14 205 / 0.5)"
                        : "oklch(0.65 0.29 328 / 0.5)"
                    }`,
                  }}
                >
                  {OPTION_LABELS[idx]}
                </span>
                <span
                  className="flex-1 text-sm font-medium"
                  style={{ color: "oklch(0.88 0.01 240)" }}
                >
                  {option}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
