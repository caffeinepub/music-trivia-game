import List "mo:core/List";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

actor {
  type Question = {
    id : Nat;
    text : Text;
    category : Category;
    difficulty : Difficulty;
    options : [Text];
    correctAnswer : Nat;
  };

  module Question {
    public func compare(q1 : Question, q2 : Question) : Order.Order {
      Nat.compare(q1.id, q2.id);
    };
  };

  type Category = { #singers; #songTitles; #lyrics; #albums; #genres; #funFacts };
  type Difficulty = { #easy; #medium; #hard };
  type Answer = { questionId : Nat; selectedOption : Nat };
  type GameResult = {
    questions : [Question];
    answers : [Answer];
    correctCount : Nat;
    results : [(Bool, Nat)];
  };
  type LeaderboardEntry = {
    playerName : Text;
    score : Nat;
    streak : Nat;
    difficulty : Text;
    timestamp : Int;
  };

  let questions = List.fromIter<{
    id : Nat;
    text : Text;
    category : Category;
    difficulty : Difficulty;
    options : [Text];
    correctAnswer : Nat;
  }>(
    [
      // Pop - Singers
      {
        id = 1;
        text = "Who sang 'Shape of You'?";
        category = #singers;
        difficulty = #easy;
        options = ["Ed Sheeran", "Justin Bieber", "Ariana Grande", "Taylor Swift"];
        correctAnswer = 0;
      },
      {
        id = 2;
        text = "Which artist released the album 'Future Nostalgia'?";
        category = #singers;
        difficulty = #medium;
        options = ["Dua Lipa", "Lady Gaga", "Billie Eilish", "Selena Gomez"];
        correctAnswer = 0;
      },
      // Pop - Song Titles
      {
        id = 3;
        text = "Finish the song title: 'Blinding ___'";
        category = #songTitles;
        difficulty = #easy;
        options = ["Lights", "Night", "Dreams", "Vibes"];
        correctAnswer = 0;
      },
      {
        id = 4;
        text = "'Roar' is a hit song by which artist?";
        category = #songTitles;
        difficulty = #medium;
        options = ["Katy Perry", "Shakira", "Adele", "Britney Spears"];
        correctAnswer = 0;
      },
      // Pop - Lyrics
      {
        id = 5;
        text = "Which song features the lyrics: 'I'm off the deep end, watch as I dive in'";
        category = #lyrics;
        difficulty = #hard;
        options = ["Shallow", "Rolling in the Deep", "Someone Like You", "Halo"];
        correctAnswer = 0;
      },
      {
        id = 6;
        text = "Who sings 'I got that sunshine in my pocket'?";
        category = #lyrics;
        difficulty = #easy;
        options = ["Justin Timberlake", "Bruno Mars", "Pharrell Williams", "The Weeknd"];
        correctAnswer = 0;
      },
      // Pop - General
      {
        id = 7;
        text = "Which pop star's fans are called 'Swifties'?";
        category = #funFacts;
        difficulty = #easy;
        options = ["Taylor Swift", "Ariana Grande", "Beyoncé", "Selena Gomez"];
        correctAnswer = 0;
      },
      {
        id = 8;
        text = "What is Harry Styles' debut solo single called?";
        category = #songTitles;
        difficulty = #medium;
        options = ["Sign of the Times", "Watermelon Sugar", "Adore You", "Kiwi"];
        correctAnswer = 0;
      },
      // Rock - Singers
      {
        id = 9;
        text = "What band was Freddie Mercury the lead singer of?";
        category = #singers;
        difficulty = #easy;
        options = ["Queen", "The Beatles", "Led Zeppelin", "Pink Floyd"];
        correctAnswer = 0;
      },
      {
        id = 10;
        text = "Kurt Cobain was the frontman for which band?";
        category = #singers;
        difficulty = #medium;
        options = ["Nirvana", "Pearl Jam", "Foo Fighters", "Soundgarden"];
        correctAnswer = 0;
      },
      // Rock - Song Titles
      {
        id = 11;
        text = "'Bohemian Rhapsody' is a famous song by which band?";
        category = #songTitles;
        difficulty = #easy;
        options = ["Queen", "The Rolling Stones", "The Who", "The Eagles"];
        correctAnswer = 0;
      },
      {
        id = 12;
        text = "Finish this song title: 'Stairway to ___'";
        category = #songTitles;
        difficulty = #medium;
        options = ["Heaven", "Paradise", "Nowhere", "Success"];
        correctAnswer = 0;
      },
      // Rock - Lyrics
      {
        id = 13;
        text = "Which song has the lyrics: 'Is this the real life? Is this just fantasy?'";
        category = #lyrics;
        difficulty = #hard;
        options = ["Bohemian Rhapsody", "Imagine", "Let It Be", "Hotel California"];
        correctAnswer = 0;
      },
      {
        id = 14;
        text = "'Livin' on a Prayer' is a popular song by which band?";
        category = #lyrics;
        difficulty = #medium;
        options = ["Bon Jovi", "Aerosmith", "Guns N' Roses", "Def Leppard"];
        correctAnswer = 0;
      },
      // Rock - General
      {
        id = 15;
        text = "Who is known as 'The Boss' in rock music?";
        category = #funFacts;
        difficulty = #medium;
        options = ["Bruce Springsteen", "David Bowie", "Mick Jagger", "Paul McCartney"];
        correctAnswer = 0;
      },
      {
        id = 16;
        text = "Which band released the album 'Back in Black'?";
        category = #albums;
        difficulty = #easy;
        options = ["AC/DC", "Led Zeppelin", "Queen", "The Rolling Stones"];
        correctAnswer = 0;
      },
      // Hip-Hop - Singers
      {
        id = 17;
        text = "Who is known as 'The King of Hip-Hop'?";
        category = #singers;
        difficulty = #medium;
        options = ["Eminem", "Jay-Z", "Dr. Dre", "Kanye West"];
        correctAnswer = 0;
      },
      {
        id = 18;
        text = "Which rapper released the album 'Astroworld'?";
        category = #singers;
        difficulty = #medium;
        options = ["Travis Scott", "Drake", "Kendrick Lamar", "J. Cole"];
        correctAnswer = 0;
      },
      // Hip-Hop - Song Titles
      {
        id = 19;
        text = "Finish this song title: 'Sicko ___'";
        category = #songTitles;
        difficulty = #easy;
        options = ["Mode", "Wave", "Flow", "Rhythm"];
        correctAnswer = 0;
      },
      {
        id = 20;
        text = "'God's Plan' is a hit song by which artist?";
        category = #songTitles;
        difficulty = #easy;
        options = ["Drake", "Kanye West", "Jay-Z", "Post Malone"];
        correctAnswer = 0;
      },
      // Hip-Hop - Lyrics
      {
        id = 21;
        text = "Who raps: 'If you havin' girl problems, I feel bad for you son...'";
        category = #lyrics;
        difficulty = #hard;
        options = ["Jay-Z", "Eminem", "Kanye West", "Lil Wayne"];
        correctAnswer = 0;
      },
      {
        id = 22;
        text = "Which rapper's lyrics include 'Sip, sip, sippin' on some Henny on ice'?";
        category = #lyrics;
        difficulty = #medium;
        options = ["Post Malone", "Drake", "Future", "Travis Scott"];
        correctAnswer = 0;
      },
      // Hip-Hop - General
      {
        id = 23;
        text = "What is the real name of rapper Eminem?";
        category = #funFacts;
        difficulty = #easy;
        options = ["Marshall Mathers", "Sean Combs", "Andre Young", "Christopher Wallace"];
        correctAnswer = 0;
      },
      {
        id = 24;
        text = "Which genre did Kanye West's '808s & Heartbreak' influence?";
        category = #albums;
        difficulty = #medium;
        options = ["Hip-Hop", "Country", "Rock", "Jazz"];
        correctAnswer = 0;
      },
      // R&B - Singers
      {
        id = 25;
        text = "Who is known as the 'Queen of R&B'?";
        category = #singers;
        difficulty = #medium;
        options = ["Beyoncé", "Mariah Carey", "Whitney Houston", "Mary J. Blige"];
        correctAnswer = 0;
      },
      {
        id = 26;
        text = "Which singer released the album 'Channel Orange'?";
        category = #singers;
        difficulty = #hard;
        options = ["Frank Ocean", "Miguel", "The Weeknd", "Khalid"];
        correctAnswer = 0;
      },
      // R&B - Song Titles
      {
        id = 27;
        text = "Finish this song title: 'No ___ Left to Cry'";
        category = #songTitles;
        difficulty = #easy;
        options = ["Tears", "Regrets", "Time", "Love"];
        correctAnswer = 0;
      },
      {
        id = 28;
        text = "Which song features the lyrics: 'Cause if you liked it, then you shoulda put a ring on it...'";
        category = #lyrics;
        difficulty = #easy;
        options = ["Single Ladies", "Irreplaceable", "Halo", "Love On Top"];
        correctAnswer = 0;
      },
      // R&B - Lyrics
      {
        id = 29;
        text = "Who sang: 'I just wanna lay in my bed, feel my heartbeat'?";
        category = #lyrics;
        difficulty = #hard;
        options = ["SZA", "H.E.R.", "Jhené Aiko", "Alicia Keys"];
        correctAnswer = 0;
      },
      {
        id = 30;
        text = "'All of Me' is a popular song by which R&B artist?";
        category = #lyrics;
        difficulty = #easy;
        options = ["John Legend", "Usher", "Ne-Yo", "Alicia Keys"];
        correctAnswer = 0;
      },
      // R&B - General
      {
        id = 31;
        text = "What year was Beyoncé's 'Lemonade' album released?";
        category = #albums;
        difficulty = #medium;
        options = ["2016", "2013", "2017", "2015"];
        correctAnswer = 0;
      },
      {
        id = 32;
        text = "Who is known as the 'Prince of Motown'?";
        category = #funFacts;
        difficulty = #hard;
        options = ["Marvin Gaye", "Prince", "Stevie Wonder", "Michael Jackson"];
        correctAnswer = 0;
      },
      // K-pop & International - Singers
      {
        id = 33;
        text = "Which group released 'Dynamite'?";
        category = #singers;
        difficulty = #easy;
        options = ["BTS", "BLACKPINK", "EXO", "TWICE"];
        correctAnswer = 0;
      },
      {
        id = 34;
        text = "Who is known as the 'King of K-pop'?";
        category = #funFacts;
        difficulty = #medium;
        options = ["G-Dragon", "Jungkook", "Taeyang", "Baekhyun"];
        correctAnswer = 0;
      },
      // K-pop & International - Song Titles
      {
        id = 35;
        text = "Finish this song title: 'Gangnam ___'";
        category = #songTitles;
        difficulty = #easy;
        options = ["Style", "Party", "Dance", "Night"];
        correctAnswer = 0;
      },
      {
        id = 36;
        text = "'Kill This Love' is a song by which K-pop group?";
        category = #songTitles;
        difficulty = #easy;
        options = ["BLACKPINK", "BTS", "TWICE", "RED VELVET"];
        correctAnswer = 0;
      },
      // K-pop & International - Lyrics
      {
        id = 37;
        text = "Which group sings: 'I'm in the stars tonight, so watch me bring the fire and set the night alight'";
        category = #lyrics;
        difficulty = #medium;
        options = ["BTS", "EXO", "NCT", "SEVENTEEN"];
        correctAnswer = 0;
      },
      {
        id = 38;
        text = "Who sings: 'Cause I-I-I'm in the stars tonight, so watch me bring the fire and set the night alight'";
        category = #lyrics;
        difficulty = #easy;
        options = ["BTS", "BLACKPINK", "EXO", "TWICE"];
        correctAnswer = 0;
      },
      // Genres & Fun Facts
      {
        id = 39;
        text = "Reggaeton is a music genre that originated in which region?";
        category = #genres;
        difficulty = #medium;
        options = ["Latin America", "Africa", "Europe", "Asia"];
        correctAnswer = 0;
      },
      {
        id = 40;
        text = "What year did the first MTV Music Awards air?";
        category = #funFacts;
        difficulty = #hard;
        options = ["1984", "1980", "1990", "1995"];
        correctAnswer = 0;
      },
      {
        id = 41;
        text = "Which genre is known for its 808 drum machine beats?";
        category = #genres;
        difficulty = #medium;
        options = ["Hip-Hop", "Jazz", "Country", "Rock"];
        correctAnswer = 0;
      },
      {
        id = 42;
        text = "Who is considered the 'Father of Rock and Roll'?";
        category = #funFacts;
        difficulty = #hard;
        options = ["Chuck Berry", "Elvis Presley", "Little Richard", "Buddy Holly"];
        correctAnswer = 0;
      },
      // Additional Questions
      {
        id = 43;
        text = "Who released the album 'The College Dropout'?";
        category = #albums;
        difficulty = #medium;
        options = ["Kanye West", "Jay-Z", "Drake", "Lil Wayne"];
        correctAnswer = 0;
      },
      {
        id = 44;
        text = "Which artist is known for the song 'Havana'?";
        category = #songTitles;
        difficulty = #easy;
        options = ["Camila Cabello", "Selena Gomez", "Demi Lovato", "Shakira"];
        correctAnswer = 0;
      },
      {
        id = 45;
        text = "Who sang 'Billie Jean'?";
        category = #singers;
        difficulty = #easy;
        options = ["Michael Jackson", "Prince", "Stevie Wonder", "Bruno Mars"];
        correctAnswer = 0;
      },
      {
        id = 46;
        text = "Which band released 'Stairway to Heaven'?";
        category = #songTitles;
        difficulty = #medium;
        options = ["Led Zeppelin", "The Beatles", "Pink Floyd", "Queen"];
        correctAnswer = 0;
      },
      {
        id = 47;
        text = "Which artist released the album 'Lemonade'?";
        category = #albums;
        difficulty = #easy;
        options = ["Beyoncé", "Rihanna", "Adele", "Taylor Swift"];
        correctAnswer = 0;
      },
      {
        id = 48;
        text = "Who is known for the song 'Juice'?";
        category = #songTitles;
        difficulty = #medium;
        options = ["Lizzo", "Cardi B", "Nicki Minaj", "Doja Cat"];
        correctAnswer = 0;
      },
      {
        id = 49;
        text = "Which artist is known as the 'Queen of Soul'?";
        category = #singers;
        difficulty = #medium;
        options = ["Aretha Franklin", "Whitney Houston", "Diana Ross", "Patti LaBelle"];
        correctAnswer = 0;
      },
      {
        id = 50;
        text = "Who released the song 'Old Town Road'?";
        category = #songTitles;
        difficulty = #easy;
        options = ["Lil Nas X", "Billy Ray Cyrus", "Post Malone", "Travis Scott"];
        correctAnswer = 0;
      },
      {
        id = 51;
        text = "Which artist is known for the album '25'?";
        category = #albums;
        difficulty = #easy;
        options = ["Adele", "Taylor Swift", "Beyoncé", "Lady Gaga"];
        correctAnswer = 0;
      },
      {
        id = 52;
        text = "Who sang 'Thriller'?";
        category = #singers;
        difficulty = #easy;
        options = ["Michael Jackson", "Prince", "Stevie Wonder", "Bruno Mars"];
        correctAnswer = 0;
      },
      {
        id = 53;
        text = "Which band released 'Wonderwall'?";
        category = #songTitles;
        difficulty = #medium;
        options = ["Oasis", "Blur", "The Verve", "Radiohead"];
        correctAnswer = 0;
      },
      {
        id = 54;
        text = "Who is known for the song 'Blinding Lights'?";
        category = #songTitles;
        difficulty = #easy;
        options = ["The Weeknd", "Drake", "Post Malone", "Bruno Mars"];
        correctAnswer = 0;
      },
      {
        id = 55;
        text = "Which artist released the album 'ANTI'?";
        category = #albums;
        difficulty = #medium;
        options = ["Rihanna", "Beyoncé", "Adele", "Taylor Swift"];
        correctAnswer = 0;
      },
      {
        id = 56;
        text = "Who sang 'Uptown Funk'?";
        category = #singers;
        difficulty = #easy;
        options = ["Bruno Mars", "Mark Ronson", "Pharrell Williams", "Justin Timberlake"];
        correctAnswer = 0;
      },
      {
        id = 57;
        text = "Which band released 'Yellow'?";
        category = #songTitles;
        difficulty = #medium;
        options = ["Coldplay", "Radiohead", "Oasis", "Blur"];
        correctAnswer = 0;
      },
      {
        id = 58;
        text = "Who is known for the album 'After Hours'?";
        category = #albums;
        difficulty = #easy;
        options = ["The Weeknd", "Drake", "Post Malone", "Bruno Mars"];
        correctAnswer = 0;
      },
      {
        id = 59;
        text = "Which artist is known for the song 'Say So'?";
        category = #songTitles;
        difficulty = #medium;
        options = ["Doja Cat", "Cardi B", "Nicki Minaj", "Lizzo"];
        correctAnswer = 0;
      },
      {
        id = 60;
        text = "Who released the album 'Future Nostalgia'?";
        category = #albums;
        difficulty = #medium;
        options = ["Dua Lipa", "Lady Gaga", "Billie Eilish", "Selena Gomez"];
        correctAnswer = 0;
      },
    ].values(),
  );
  var leaderboard : [LeaderboardEntry] = [];

  func take(array : [Question], n : Nat) : [Question] {
    let arraySize = array.size();
    if (n >= arraySize) {
      array;
    } else {
      Array.tabulate<Question>(n, func(i) { array[i] });
    };
  };

  public query ({ caller }) func getQuestions(difficulty : Difficulty, numQuestions : Nat) : async [Question] {
    let filteredQuestions = questions.filter(func(q) { q.difficulty == difficulty });
    if (filteredQuestions.isEmpty()) {
      Runtime.trap("No questions found for the selected difficulty");
    };
    take(filteredQuestions.toArray(), numQuestions);
  };

  public shared ({ caller }) func submitAnswers(questionIds : [Nat], answers : [Nat]) : async GameResult {
    let questionsArray = questions.toArray();
    let submittedAnswersSize = answers.size();
    let filteredQuestions = questionsArray.filter(
      func(q) { questionIds.find(func(id) { id == q.id }) != null }
    );
    let answersList = List.empty<Answer>();
    for (i in Nat.range(0, submittedAnswersSize)) {
      answersList.add({ questionId = questionIds[i]; selectedOption = answers[i] });
    };

    var correctCount = 0;
    let resultsList = List.empty<(Bool, Nat)>();

    for (i in Nat.range(0, filteredQuestions.size())) {
      if (i < answers.size()) {
        let correctAnswer = filteredQuestions[i].correctAnswer;
        let isCorrect = correctAnswer == answers[i];
        if (isCorrect) {
          correctCount += 1;
        };
        resultsList.add((isCorrect, correctAnswer));
      } else {
        // Not enough answers provided, mark the rest as incorrect
        resultsList.add((false, filteredQuestions[i].correctAnswer));
      };
    };

    {
      questions = filteredQuestions;
      answers = answersList.toArray();
      correctCount;
      results = resultsList.toArray();
    };
  };

  public shared ({ caller }) func submitScore(playerName : Text, score : Nat, streak : Nat, difficulty : Text) : async () {
    let entry : LeaderboardEntry = {
      playerName;
      score;
      streak;
      difficulty;
      timestamp = Time.now();
    };
    leaderboard := leaderboard.concat([entry]);
  };

  func compareEntries(e1 : LeaderboardEntry, e2 : LeaderboardEntry) : Order.Order {
    Nat.compare(e2.score, e1.score);
  };

  public query ({ caller }) func getLeaderboard(limit : Nat) : async [LeaderboardEntry] {
    let sorted = leaderboard.sort(compareEntries);
    let arraySize = sorted.size();
    if (limit >= arraySize) {
      sorted;
    } else {
      Array.tabulate<LeaderboardEntry>(limit, func(i) { sorted[i] });
    };
  };
};
