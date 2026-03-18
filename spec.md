# BeatBlaze - Global Leaderboard

## Current State
BeatBlaze is a music trivia game with:
- Multiple-choice questions, 56+ questions, 6 categories
- Countdown timer, 3 difficulty levels, score and streak tracking
- Results review at end of game
- Infinity mode for endless questions
- Options shuffled randomly
- "HYBE MUSIC" subheading on home screen
- No player identity or global score tracking

## Requested Changes (Diff)

### Add
- Player name entry field on the home screen (before starting a game)
- Backend: `leaderboard` stable storage for entries (playerName, score, streak, difficulty, timestamp)
- Backend: `submitScore` function to save a score entry
- Backend: `getLeaderboard` function returning top N entries
- Frontend: Leaderboard screen/modal showing global rankings
- Rankings sorted by score descending; streak and difficulty shown as secondary info
- "View Leaderboard" button on home screen
- Auto-submit score to leaderboard after a game ends (results screen)

### Modify
- HomeScreen: add player name input, pass name to game flow
- ResultsScreen: submit score on mount, show a "View Leaderboard" button
- App.tsx: pass playerName state through game flow

### Remove
- Nothing removed

## Implementation Plan
1. Update backend `main.mo`: add LeaderboardEntry type, stable leaderboard array, `submitScore` and `getLeaderboard` public functions
2. Update HomeScreen to include name input field
3. Update App.tsx to manage playerName state and pass it through
4. Update ResultsScreen to call submitScore and show a leaderboard link
5. Create LeaderboardScreen component showing top entries with rank, name, score, streak, difficulty
6. Add navigation to/from LeaderboardScreen in App.tsx
