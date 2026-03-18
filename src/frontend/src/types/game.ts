export type GameScreen = "home" | "quiz" | "results" | "leaderboard";
export type GameDifficulty = "easy" | "medium" | "hard";
export type GameCategory =
  | "all"
  | "singers"
  | "songTitles"
  | "lyrics"
  | "albums"
  | "genres"
  | "funFacts";

export interface PlayerAnswer {
  questionId: number;
  selectedOption: number; // -1 = timed out
  isCorrect: boolean;
}

export const TIMER_SECONDS: Record<GameDifficulty, number> = {
  easy: 20,
  medium: 15,
  hard: 10,
};

export const QUESTIONS_PER_GAME = 10;
