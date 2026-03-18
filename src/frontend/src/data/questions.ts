export type QuestionCategory =
  | "singers"
  | "songTitles"
  | "lyrics"
  | "albums"
  | "genres"
  | "funFacts";
export type QuestionDifficulty = "easy" | "medium" | "hard";

export interface LocalQuestion {
  id: number;
  category: QuestionCategory;
  difficulty: QuestionDifficulty;
  text: string;
  options: string[];
  correctAnswer: number;
}

/** Shuffle the options of a question and update correctAnswer to match. */
export function shuffleOptions(q: LocalQuestion): LocalQuestion {
  const correctText = q.options[q.correctAnswer];
  const shuffled = [...q.options].sort(() => Math.random() - 0.5);
  return {
    ...q,
    options: shuffled,
    correctAnswer: shuffled.indexOf(correctText),
  };
}

export const QUESTIONS: LocalQuestion[] = [
  // ── SINGERS / ARTISTS ──
  {
    id: 1,
    category: "singers",
    difficulty: "easy",
    text: "Which artist is known as the 'Queen of Pop'?",
    options: ["Beyoncé", "Rihanna", "Madonna", "Lady Gaga"],
    correctAnswer: 2,
  },
  {
    id: 2,
    category: "singers",
    difficulty: "easy",
    text: "Which K-pop group released the hit album 'Map of the Soul: 7'?",
    options: ["BLACKPINK", "BTS", "EXO", "TWICE"],
    correctAnswer: 1,
  },
  {
    id: 3,
    category: "singers",
    difficulty: "easy",
    text: "Drake is primarily a rapper from which city?",
    options: ["New York", "Los Angeles", "Toronto", "Atlanta"],
    correctAnswer: 2,
  },
  {
    id: 4,
    category: "singers",
    difficulty: "medium",
    text: "Which artist's real name is Aubrey Drake Graham?",
    options: ["Kendrick Lamar", "Drake", "J. Cole", "Travis Scott"],
    correctAnswer: 1,
  },
  {
    id: 5,
    category: "singers",
    difficulty: "medium",
    text: "Billie Eilish won the Grammy for 'Record of the Year' in 2020 for which song?",
    options: ["Happier Than Ever", "Ocean Eyes", "Bad Guy", "Lovely"],
    correctAnswer: 2,
  },
  {
    id: 6,
    category: "singers",
    difficulty: "medium",
    text: "Which artist is nicknamed 'The Weeknd' and is known for his falsetto?",
    options: ["Abel Tesfaye", "Frank Ocean", "Miguel", "Bruno Mars"],
    correctAnswer: 0,
  },
  {
    id: 7,
    category: "singers",
    difficulty: "hard",
    text: "Freddie Mercury was the lead vocalist of which legendary rock band?",
    options: ["Led Zeppelin", "The Rolling Stones", "Queen", "Aerosmith"],
    correctAnswer: 2,
  },
  {
    id: 8,
    category: "singers",
    difficulty: "hard",
    text: "Which artist has the most Grammy wins of all time as of 2024?",
    options: ["Beyoncé", "Taylor Swift", "Adele", "Jay-Z"],
    correctAnswer: 0,
  },
  {
    id: 9,
    category: "singers",
    difficulty: "hard",
    text: "What is Lady Gaga's real name?",
    options: [
      "Stefani Germanotta",
      "Alicia Moore",
      "Melissa Jefferson",
      "Robyn Fenty",
    ],
    correctAnswer: 0,
  },
  // ── SONG TITLES ──
  {
    id: 10,
    category: "songTitles",
    difficulty: "easy",
    text: "Which Taylor Swift song includes the lyric 'We are never ever getting back together'?",
    options: [
      "Shake It Off",
      "Blank Space",
      "We Are Never Ever Getting Back Together",
      "Love Story",
    ],
    correctAnswer: 2,
  },
  {
    id: 11,
    category: "songTitles",
    difficulty: "easy",
    text: "What is the name of Ed Sheeran's hit song featuring Justin Bieber?",
    options: ["Perfect", "I Don't Care", "Shape of You", "Bad Habits"],
    correctAnswer: 1,
  },
  {
    id: 12,
    category: "songTitles",
    difficulty: "easy",
    text: "Ariana Grande's '7 Rings' samples which classic musical?",
    options: [
      "Grease",
      "My Favorite Things from The Sound of Music",
      "West Side Story",
      "Chicago",
    ],
    correctAnswer: 1,
  },
  {
    id: 13,
    category: "songTitles",
    difficulty: "medium",
    text: "'HUMBLE.' is a famous track by which rapper?",
    options: ["J. Cole", "Drake", "Kendrick Lamar", "Cardi B"],
    correctAnswer: 2,
  },
  {
    id: 14,
    category: "songTitles",
    difficulty: "medium",
    text: "What BTS song was the first Korean song to hit #1 on the Billboard Hot 100?",
    options: ["DNA", "Dynamite", "Boy With Luv", "Butter"],
    correctAnswer: 1,
  },
  {
    id: 15,
    category: "songTitles",
    difficulty: "medium",
    text: "Dua Lipa's 'Levitating' featured which rapper on the remix?",
    options: ["Lil Nas X", "DaBaby", "Jack Harlow", "Roddy Ricch"],
    correctAnswer: 1,
  },
  {
    id: 16,
    category: "songTitles",
    difficulty: "hard",
    text: "Which Pink Floyd album features the iconic song 'Comfortably Numb'?",
    options: [
      "Dark Side of the Moon",
      "Wish You Were Here",
      "The Wall",
      "Animals",
    ],
    correctAnswer: 2,
  },
  {
    id: 17,
    category: "songTitles",
    difficulty: "hard",
    text: "'Mr. Brightside' by The Killers was released in which year?",
    options: ["2001", "2003", "2005", "2007"],
    correctAnswer: 1,
  },
  // ── LYRICS ──
  {
    id: 18,
    category: "lyrics",
    difficulty: "easy",
    text: "Complete the lyric: 'Is this the real life? Is this just ___?' (Queen)",
    options: ["a dream", "fantasy", "an illusion", "reality"],
    correctAnswer: 1,
  },
  {
    id: 19,
    category: "lyrics",
    difficulty: "easy",
    text: "Complete: 'Baby, I was born this way' — who sang it?",
    options: ["Beyoncé", "Madonna", "Lady Gaga", "Rihanna"],
    correctAnswer: 2,
  },
  {
    id: 20,
    category: "lyrics",
    difficulty: "easy",
    text: "'I will always love you' is associated with which artist?",
    options: ["Mariah Carey", "Celine Dion", "Whitney Houston", "Dolly Parton"],
    correctAnswer: 2,
  },
  {
    id: 21,
    category: "lyrics",
    difficulty: "medium",
    text: "In Eminem's 'Lose Yourself', what does he say you only get one shot of?",
    options: ["One moment", "One chance", "One opportunity", "One shot"],
    correctAnswer: 2,
  },
  {
    id: 22,
    category: "lyrics",
    difficulty: "medium",
    text: "Finish the Rihanna lyric: 'You can stand under my ___'",
    options: ["umbrella", "rainbow", "shelter", "stars"],
    correctAnswer: 0,
  },
  {
    id: 23,
    category: "lyrics",
    difficulty: "medium",
    text: "In 'Shape of You' by Ed Sheeran, what does he say the bar puts on?",
    options: ["A movie", "A show", "A song", "A party"],
    correctAnswer: 1,
  },
  {
    id: 24,
    category: "lyrics",
    difficulty: "hard",
    text: "In 'Alright' by Kendrick Lamar, what does he say when the morning comes?",
    options: ["We gonna be alright", "We rise up", "Shine on", "We gonna fly"],
    correctAnswer: 0,
  },
  {
    id: 25,
    category: "lyrics",
    difficulty: "hard",
    text: "Frank Ocean's 'Thinkin Bout You' begins with 'A tornado flew around my ___'",
    options: ["heart", "mind", "room", "world"],
    correctAnswer: 2,
  },
  // ── ALBUMS ──
  {
    id: 26,
    category: "albums",
    difficulty: "easy",
    text: "Which Beyoncé album features the song 'Crazy in Love'?",
    options: [
      "Lemonade",
      "Dangerously in Love",
      "I Am... Sasha Fierce",
      "B'Day",
    ],
    correctAnswer: 1,
  },
  {
    id: 27,
    category: "albums",
    difficulty: "easy",
    text: "Michael Jackson's 'Thriller' is the best-selling album of all time. What year was it released?",
    options: ["1979", "1980", "1982", "1985"],
    correctAnswer: 2,
  },
  {
    id: 28,
    category: "albums",
    difficulty: "medium",
    text: "Taylor Swift's '1989' album was named after what?",
    options: ["Her birth year", "A famous event", "A song", "A book"],
    correctAnswer: 0,
  },
  {
    id: 29,
    category: "albums",
    difficulty: "medium",
    text: "Kendrick Lamar's Pulitzer Prize-winning album is called?",
    options: [
      "To Pimp a Butterfly",
      "good kid, m.A.A.d city",
      "DAMN.",
      "Mr. Morale & The Big Steppers",
    ],
    correctAnswer: 2,
  },
  {
    id: 30,
    category: "albums",
    difficulty: "medium",
    text: "Adele's album '21' is named after what?",
    options: [
      "Her street address",
      "Her age when she recorded it",
      "Her first hit",
      "A lucky number",
    ],
    correctAnswer: 1,
  },
  {
    id: 31,
    category: "albums",
    difficulty: "hard",
    text: "Which Radiohead album features the track 'Karma Police'?",
    options: ["OK Computer", "The Bends", "Kid A", "Amnesiac"],
    correctAnswer: 0,
  },
  {
    id: 32,
    category: "albums",
    difficulty: "hard",
    text: "What is the name of Frank Ocean's visual album released in 2016?",
    options: ["Channel Orange", "Blonde", "Nostalgia, Ultra", "Endless"],
    correctAnswer: 1,
  },
  // ── GENRES ──
  {
    id: 33,
    category: "genres",
    difficulty: "easy",
    text: "Hip-hop as a genre originated in which U.S. city in the early 1970s?",
    options: ["Los Angeles", "Chicago", "New York", "Atlanta"],
    correctAnswer: 2,
  },
  {
    id: 34,
    category: "genres",
    difficulty: "easy",
    text: "Which genre blends country and rock music?",
    options: ["Folk", "Bluegrass", "Country rock", "Alternative"],
    correctAnswer: 2,
  },
  {
    id: 35,
    category: "genres",
    difficulty: "medium",
    text: "K-pop stands for which Korean phrase?",
    options: [
      "Korean Pop",
      "Korea Popular",
      "Korean Popularity",
      "Korean Progressive",
    ],
    correctAnswer: 0,
  },
  {
    id: 36,
    category: "genres",
    difficulty: "medium",
    text: "Trap music originated in which U.S. city?",
    options: ["New York", "Houston", "Atlanta", "Miami"],
    correctAnswer: 2,
  },
  {
    id: 37,
    category: "genres",
    difficulty: "medium",
    text: "Which genre is Adele primarily known for?",
    options: ["R&B", "Country", "Soul/Pop", "Jazz"],
    correctAnswer: 2,
  },
  {
    id: 38,
    category: "genres",
    difficulty: "hard",
    text: "Afrobeats is most closely associated with music from which continent?",
    options: ["North America", "Europe", "Africa", "Asia"],
    correctAnswer: 2,
  },
  {
    id: 39,
    category: "genres",
    difficulty: "hard",
    text: "Amapiano originated in which country?",
    options: ["Nigeria", "Ghana", "Kenya", "South Africa"],
    correctAnswer: 3,
  },
  // ── FUN FACTS ──
  {
    id: 40,
    category: "funFacts",
    difficulty: "easy",
    text: "How many Grammys has Beyoncé won as of 2024, making her the most awarded artist in Grammy history?",
    options: ["28", "32", "40", "22"],
    correctAnswer: 1,
  },
  {
    id: 41,
    category: "funFacts",
    difficulty: "easy",
    text: "'Happy Birthday to You' was originally called what?",
    options: [
      "Good Morning to You",
      "Happy Day to You",
      "Celebrate to You",
      "Birthday Song",
    ],
    correctAnswer: 0,
  },
  {
    id: 42,
    category: "funFacts",
    difficulty: "medium",
    text: "Which song held the record for the most weeks at #1 on the Billboard Hot 100 with 19 weeks?",
    options: [
      "Old Town Road by Lil Nas X",
      "Blinding Lights by The Weeknd",
      "Shape of You by Ed Sheeran",
      "Despacito by Luis Fonsi",
    ],
    correctAnswer: 0,
  },
  {
    id: 43,
    category: "funFacts",
    difficulty: "medium",
    text: "The Beatles hold the record for the most #1 hits on the Billboard Hot 100 with how many?",
    options: ["15", "18", "20", "22"],
    correctAnswer: 2,
  },
  {
    id: 44,
    category: "funFacts",
    difficulty: "medium",
    text: "Which streaming platform pays the highest per-stream royalty rate?",
    options: ["Spotify", "Apple Music", "Tidal", "Amazon Music"],
    correctAnswer: 2,
  },
  {
    id: 45,
    category: "funFacts",
    difficulty: "hard",
    text: "What key signature is known as the 'saddest key' in classical music theory?",
    options: ["A Minor", "D Minor", "G Minor", "C Minor"],
    correctAnswer: 1,
  },
  {
    id: 46,
    category: "funFacts",
    difficulty: "hard",
    text: "YouTube's first music video to reach 1 billion views was?",
    options: [
      "Gangnam Style",
      "Baby by Justin Bieber",
      "Despacito",
      "Shape of You",
    ],
    correctAnswer: 0,
  },
  {
    id: 47,
    category: "funFacts",
    difficulty: "hard",
    text: "What is the most-streamed song on Spotify of all time as of 2024?",
    options: [
      "Blinding Lights",
      "Shape of You",
      "Dance Monkey",
      "Someone You Loved",
    ],
    correctAnswer: 0,
  },
  {
    id: 48,
    category: "singers",
    difficulty: "easy",
    text: "Rihanna is from which Caribbean island?",
    options: ["Jamaica", "Trinidad", "Barbados", "Haiti"],
    correctAnswer: 2,
  },
  {
    id: 49,
    category: "songTitles",
    difficulty: "easy",
    text: "Which Olivia Rodrigo song was her debut single?",
    options: ["Good 4 U", "Brutal", "Drivers License", "Deja Vu"],
    correctAnswer: 2,
  },
  {
    id: 50,
    category: "albums",
    difficulty: "easy",
    text: "Which Harry Styles album features 'Watermelon Sugar'?",
    options: ["Harry Styles", "Fine Line", "Harry's House", "One Direction"],
    correctAnswer: 1,
  },
  {
    id: 51,
    category: "lyrics",
    difficulty: "easy",
    text: "'Just the way you are' is a hit by which artist?",
    options: ["John Legend", "Bruno Mars", "Jason Mraz", "Charlie Puth"],
    correctAnswer: 1,
  },
  {
    id: 52,
    category: "singers",
    difficulty: "medium",
    text: "Which rapper's real name is Belcalis Marlenis Almánzar?",
    options: ["Nicki Minaj", "Cardi B", "Lizzo", "Megan Thee Stallion"],
    correctAnswer: 1,
  },
  {
    id: 53,
    category: "genres",
    difficulty: "easy",
    text: "Which genre does Bob Marley primarily represent?",
    options: ["Calypso", "Soca", "Reggae", "Ska"],
    correctAnswer: 2,
  },
  {
    id: 54,
    category: "funFacts",
    difficulty: "easy",
    text: "What are the members of BTS collectively known as?",
    options: ["Blinks", "Armys", "Exo-Ls", "Stays"],
    correctAnswer: 1,
  },
  {
    id: 55,
    category: "songTitles",
    difficulty: "hard",
    text: "'Ode to My Family' is a hit by which Irish rock band?",
    options: ["U2", "The Cranberries", "Snow Patrol", "The Script"],
    correctAnswer: 1,
  },
  {
    id: 56,
    category: "albums",
    difficulty: "hard",
    text: "Kanye West's 'My Beautiful Dark Twisted Fantasy' was released in which year?",
    options: ["2008", "2009", "2010", "2011"],
    correctAnswer: 2,
  },
];

export function getFilteredQuestions(
  difficulty: QuestionDifficulty,
  category: QuestionCategory | "all",
  count: number,
): LocalQuestion[] {
  let pool = QUESTIONS.filter((q) => q.difficulty === difficulty);
  if (category !== "all") {
    pool = pool.filter((q) => q.category === category);
  }
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled
    .slice(0, Math.min(count, shuffled.length))
    .map(shuffleOptions);
}

/** Returns a shuffled batch for infinity mode — uses all difficulties if needed. */
export function getInfinityBatch(
  category: QuestionCategory | "all",
  batchSize = 20,
): LocalQuestion[] {
  const pool =
    category !== "all"
      ? QUESTIONS.filter((q) => q.category === category)
      : [...QUESTIONS];
  const shuffled = [...pool]
    .sort(() => Math.random() - 0.5)
    .map((q, i) => shuffleOptions({ ...q, id: Date.now() + i }));
  return shuffled.slice(0, Math.min(batchSize, shuffled.length));
}

export const CATEGORY_LABELS: Record<QuestionCategory | "all", string> = {
  all: "All Categories",
  singers: "Singers & Artists",
  songTitles: "Song Titles",
  lyrics: "Lyrics",
  albums: "Albums",
  genres: "Music Genres",
  funFacts: "Fun Facts",
};

export const CATEGORY_EMOJIS: Record<QuestionCategory | "all", string> = {
  all: "🎵",
  singers: "🎤",
  songTitles: "🎶",
  lyrics: "📝",
  albums: "💿",
  genres: "🎸",
  funFacts: "🎯",
};
