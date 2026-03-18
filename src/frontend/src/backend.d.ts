import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Answer {
    questionId: bigint;
    selectedOption: bigint;
}
export interface LeaderboardEntry {
    streak: bigint;
    difficulty: string;
    score: bigint;
    timestamp: bigint;
    playerName: string;
}
export interface Question {
    id: bigint;
    difficulty: Difficulty;
    text: string;
    correctAnswer: bigint;
    category: Category;
    options: Array<string>;
}
export interface GameResult {
    answers: Array<Answer>;
    results: Array<[boolean, bigint]>;
    questions: Array<Question>;
    correctCount: bigint;
}
export enum Category {
    lyrics = "lyrics",
    albums = "albums",
    singers = "singers",
    funFacts = "funFacts",
    songTitles = "songTitles",
    genres = "genres"
}
export enum Difficulty {
    easy = "easy",
    hard = "hard",
    medium = "medium"
}
export interface backendInterface {
    getLeaderboard(limit: bigint): Promise<Array<LeaderboardEntry>>;
    getQuestions(difficulty: Difficulty, numQuestions: bigint): Promise<Array<Question>>;
    submitAnswers(questionIds: Array<bigint>, answers: Array<bigint>): Promise<GameResult>;
    submitScore(playerName: string, score: bigint, streak: bigint, difficulty: string): Promise<void>;
}
