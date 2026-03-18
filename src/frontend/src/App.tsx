import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FloatingNotes } from "./components/FloatingNotes";
import { HomeScreen } from "./components/HomeScreen";
import { LeaderboardScreen } from "./components/LeaderboardScreen";
import { QuizScreen } from "./components/QuizScreen";
import { ResultsScreen } from "./components/ResultsScreen";
import { getFilteredQuestions, getInfinityBatch } from "./data/questions";
import type { LocalQuestion } from "./data/questions";
import { useActor } from "./hooks/useActor";
import type {
  GameCategory,
  GameDifficulty,
  GameScreen,
  PlayerAnswer,
} from "./types/game";
import { QUESTIONS_PER_GAME, TIMER_SECONDS } from "./types/game";

const queryClient = new QueryClient();

function GameApp() {
  const { actor } = useActor();

  const [screen, setScreen] = useState<GameScreen>("home");
  const [difficulty, setDifficulty] = useState<GameDifficulty>("medium");
  const [category, setCategory] = useState<GameCategory>("all");
  const [infinityMode, setInfinityMode] = useState(false);
  const [playerName, setPlayerName] = useState("");

  const [questions, setQuestions] = useState<LocalQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<PlayerAnswer[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  // total questions answered in infinity mode
  const [infinityCount, setInfinityCount] = useState(0);

  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS[difficulty]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Stable refs to avoid stale closures
  const questionsRef = useRef(questions);
  const currentIndexRef = useRef(currentIndex);
  const showFeedbackRef = useRef(showFeedback);
  const infinityModeRef = useRef(infinityMode);
  const categoryRef = useRef(category);
  const streakRef = useRef(streak);
  questionsRef.current = questions;
  currentIndexRef.current = currentIndex;
  showFeedbackRef.current = showFeedback;
  infinityModeRef.current = infinityMode;
  categoryRef.current = category;
  streakRef.current = streak;

  const currentQuestionId = questions[currentIndex]?.id ?? null;

  /** Load a fresh batch of infinity questions appended to the queue */
  const refillInfinityQueue = useCallback(() => {
    const batch = getInfinityBatch(categoryRef.current, 20);
    setQuestions((prev) => [...prev, ...batch]);
  }, []);

  const advanceQuestion = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = prev + 1;
      if (infinityModeRef.current) {
        setInfinityCount((c) => c + 1);
        // Refill when 5 questions remain
        if (next >= questionsRef.current.length - 5) {
          refillInfinityQueue();
        }
        return next;
      }
      if (next >= questionsRef.current.length) {
        setScreen("results");
      }
      return next;
    });
  }, [refillInfinityQueue]);

  // Reset timer/state when the active question changes
  // biome-ignore lint/correctness/useExhaustiveDependencies: currentQuestionId is the trigger
  useEffect(() => {
    if (screen !== "quiz") return;
    setTimeLeft(TIMER_SECONDS[difficulty]);
    setSelectedAnswer(null);
    setShowFeedback(false);
  }, [currentQuestionId, screen, difficulty]);

  // Timer countdown
  useEffect(() => {
    if (screen !== "quiz" || showFeedback) return;

    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          if (!showFeedbackRef.current) {
            const currentQ = questionsRef.current[currentIndexRef.current];
            if (currentQ) {
              setShowFeedback(true);
              setStreak(0); // reset streak on timeout
              setAnswers((prev) => [
                ...prev,
                {
                  questionId: currentQ.id,
                  selectedOption: -1,
                  isCorrect: false,
                },
              ]);
              setTimeout(() => advanceQuestion(), 1800);
            }
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [screen, showFeedback, advanceQuestion]);

  const handleSelectAnswer = useCallback(
    (idx: number) => {
      if (showFeedback || selectedAnswer !== null) return;
      const currentQ = questionsRef.current[currentIndexRef.current];
      if (!currentQ) return;

      const isCorrect = idx === currentQ.correctAnswer;
      setSelectedAnswer(idx);
      setShowFeedback(true);
      if (isCorrect) {
        setScore((s) => s + 1);
        setStreak((s) => {
          const next = s + 1;
          setMaxStreak((m) => Math.max(m, next));
          return next;
        });
      } else {
        setStreak(0);
      }
      setAnswers((prev) => [
        ...prev,
        { questionId: currentQ.id, selectedOption: idx, isCorrect },
      ]);
      setTimeout(() => advanceQuestion(), 1500);
    },
    [showFeedback, selectedAnswer, advanceQuestion],
  );

  const handleStopInfinity = useCallback(() => {
    setScreen("results");
  }, []);

  const startGame = useCallback(async () => {
    setScore(0);
    setAnswers([]);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setInfinityCount(0);
    setStreak(0);
    setMaxStreak(0);

    if (infinityMode) {
      const batch = getInfinityBatch(category, 20);
      setQuestions(batch);
      setScreen("quiz");
      return;
    }

    let gameQuestions: LocalQuestion[] = [];

    if (actor) {
      try {
        const backendQs = await actor.getQuestions(
          difficulty as any,
          BigInt(QUESTIONS_PER_GAME),
        );
        if (backendQs && backendQs.length > 0) {
          gameQuestions = backendQs.map((q) => ({
            id: Number(q.id),
            category: q.category as any,
            difficulty: q.difficulty as any,
            text: q.text,
            options: q.options,
            correctAnswer: Number(q.correctAnswer),
          }));
        }
      } catch (e) {
        console.warn("Backend unavailable, using local questions", e);
      }
    }

    if (gameQuestions.length === 0) {
      gameQuestions = getFilteredQuestions(
        difficulty,
        category,
        QUESTIONS_PER_GAME,
      );
    }
    if (gameQuestions.length === 0) {
      gameQuestions = getFilteredQuestions(
        difficulty,
        "all",
        QUESTIONS_PER_GAME,
      );
    }

    setQuestions(gameQuestions);
    setScreen("quiz");
  }, [actor, difficulty, category, infinityMode]);

  const currentQuestion = questions[currentIndex];

  return (
    <div
      className="relative min-h-screen overflow-y-auto"
      style={{ background: "oklch(0.13 0.032 268)" }}
    >
      <FloatingNotes />

      <AnimatePresence mode="wait">
        {screen === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HomeScreen
              difficulty={difficulty}
              category={category}
              infinityMode={infinityMode}
              playerName={playerName}
              onDifficultyChange={setDifficulty}
              onCategoryChange={setCategory}
              onInfinityModeChange={setInfinityMode}
              onPlayerNameChange={setPlayerName}
              onStart={startGame}
              onViewLeaderboard={() => setScreen("leaderboard")}
            />
          </motion.div>
        )}

        {screen === "quiz" && currentQuestion && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <QuizScreen
              question={currentQuestion}
              questionIndex={currentIndex}
              totalQuestions={questions.length}
              timeLeft={timeLeft}
              score={score}
              difficulty={difficulty}
              selectedAnswer={selectedAnswer}
              showFeedback={showFeedback}
              answers={answers}
              infinityMode={infinityMode}
              onSelectAnswer={handleSelectAnswer}
              onStopInfinity={handleStopInfinity}
            />
          </motion.div>
        )}

        {screen === "results" && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ResultsScreen
              questions={questions.slice(0, currentIndex)}
              answers={answers}
              score={score}
              totalQuestions={infinityMode ? infinityCount : questions.length}
              difficulty={difficulty}
              infinityMode={infinityMode}
              playerName={playerName}
              streak={maxStreak}
              onPlayAgain={() => setScreen("home")}
              onViewLeaderboard={() => setScreen("leaderboard")}
            />
          </motion.div>
        )}

        {screen === "leaderboard" && (
          <motion.div
            key="leaderboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LeaderboardScreen onBack={() => setScreen("home")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GameApp />
    </QueryClientProvider>
  );
}
