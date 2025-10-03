// Placement test question bank spanning topics and difficulty levels
// Types are compatible with LessonView, but PlacementTest implements its own flow

export const placementQuestions = [
  // Easy (fundamentals)
  {
    id: 'e1',
    difficulty: 'easy',
    topic: 'parts-of-speech',
    type: 'multiple-choice',
    question: 'Which word is a noun?',
    options: ['run', 'blue', 'book', 'quickly'],
    correct: 2,
    explanation: 'A noun names a person, place, thing, or idea. "Book" is a thing.'
  },
  {
    id: 'e2',
    difficulty: 'easy',
    topic: 'punctuation',
    type: 'multiple-choice',
    question: 'Which sentence is correctly capitalized and punctuated?',
    options: ['i like apples', 'I like apples', 'i like apples.', 'I like apples.'],
    correct: 3,
    explanation: 'Sentences start with a capital letter and end with a period.'
  },
  {
    id: 'e3',
    difficulty: 'easy',
    topic: 'vocabulary',
    type: 'multiple-choice',
    question: 'A synonym for "big" is:',
    options: ['tiny', 'large', 'thin', 'slow'],
    correct: 1,
    explanation: '"Large" means the same as "big".'
  },
  {
    id: 'e4',
    difficulty: 'easy',
    topic: 'sentences',
    type: 'multiple-choice',
    question: 'A simple sentence must have at least:',
    options: ['An adjective', 'A verb only', 'A subject and a verb', 'Two clauses'],
    correct: 2,
    explanation: 'A simple sentence has one subject and one verb forming a complete thought.'
  },
  {
    id: 'e5',
    difficulty: 'easy',
    topic: 'tenses',
    type: 'multiple-choice',
    question: 'Which is Simple Present?',
    options: ['She is running', 'She runs', 'She ran', 'She will run'],
    correct: 1,
    explanation: 'Simple Present uses base verb for habits and facts: "She runs".'
  },
  {
    id: 'e6',
    difficulty: 'easy',
    topic: 'parts-of-speech',
    type: 'fill-blank',
    question: 'Fill in with a verb: "The children ___ in the yard."',
    answer: ['play', 'run', 'jump', 'sing', 'dance'],
    explanation: 'Use an action word to complete the sentence.'
  },

  // Intermediate (application and rules)
  {
    id: 'm1',
    difficulty: 'intermediate',
    topic: 'punctuation',
    type: 'multiple-choice',
    question: 'Choose the correctly punctuated sentence with an introductory clause:',
    options: [
      'When it rains we stay home.',
      'When it rains, we stay home.',
      'When it rains we, stay home.',
      'When it rains we stay, home.'
    ],
    correct: 1,
    explanation: 'Use a comma after an introductory dependent clause.'
  },
  {
    id: 'm2',
    difficulty: 'intermediate',
    topic: 'sentences',
    type: 'multiple-choice',
    question: 'Which sentence is compound?',
    options: [
      'I cooked dinner.',
      'I cooked dinner and I cleaned the kitchen.',
      'Because I cooked dinner.',
      'The dinner I cooked.'
    ],
    correct: 1,
    explanation: 'Two independent clauses joined by a coordinating conjunction make a compound sentence.'
  },
  {
    id: 'm3',
    difficulty: 'intermediate',
    topic: 'vocabulary',
    type: 'multiple-choice',
    question: 'Choose the best collocation:',
    options: ['do a decision', 'make a decision', 'create a decision', 'build a decision'],
    correct: 1,
    explanation: 'We say "make a decision".'
  },
  {
    id: 'm4',
    difficulty: 'intermediate',
    topic: 'parts-of-speech',
    type: 'multiple-choice',
    question: 'In "The very tall building", the word "very" is:',
    options: ['a noun', 'a verb', 'an adverb', 'an adjective'],
    correct: 2,
    explanation: '"Very" modifies the adjective "tall", so it is an adverb.'
  },
  {
    id: 'm5',
    difficulty: 'intermediate',
    topic: 'tenses',
    type: 'multiple-choice',
    question: 'Which is Present Perfect?',
    options: ['She goes', 'She has gone', 'She will go', 'She went'],
    correct: 1,
    explanation: 'Present Perfect uses have/has + past participle.'
  },
  {
    id: 'm6',
    difficulty: 'intermediate',
    topic: 'punctuation',
    type: 'multiple-choice',
    question: 'Identify the comma splice:',
    options: [
      'I went home, I slept.',
      'I went home, and I slept.',
      'I went home; I slept.',
      'I went home. I slept.'
    ],
    correct: 0,
    explanation: 'Two independent clauses cannot be joined by a comma alone.'
  },
  {
    id: 'm7',
    difficulty: 'intermediate',
    topic: 'parts-of-speech',
    type: 'fill-blank',
    question: 'Fill in with a preposition: "The keys are ___ the table."',
    answer: ['on', 'under', 'above', 'below'],
    explanation: 'Common prepositions show spatial relationships.'
  },

  // Advanced (nuance and exceptions)
  {
    id: 'h1',
    difficulty: 'advanced',
    topic: 'punctuation',
    type: 'multiple-choice',
    question: 'Correct semicolon usage:',
    options: [
      'I was tired; because I worked late.',
      'I was tired; I worked late.',
      'I was tired, I worked late.',
      'I was tired; and I worked late.'
    ],
    correct: 1,
    explanation: 'A semicolon can join two closely related independent clauses without a conjunction.'
  },
  {
    id: 'h2',
    difficulty: 'advanced',
    topic: 'sentences',
    type: 'multiple-choice',
    question: 'Identify the complex sentence:',
    options: [
      'I finished my work; I went home.',
      'Although I was tired, I finished my work.',
      'I was tired, I finished my work.',
      'I finished my work and went home.'
    ],
    correct: 1,
    explanation: 'A complex sentence contains an independent clause and a dependent clause.'
  },
  {
    id: 'h3',
    difficulty: 'advanced',
    topic: 'vocabulary',
    type: 'multiple-choice',
    question: 'Choose the best word based on context: "After days of drought, the soil was ___ water."',
    options: ['averse to', 'devoid of', 'replete with', 'fleeting with'],
    correct: 1,
    explanation: '"Devoid of" means completely lacking.'
  },
  {
    id: 'h4',
    difficulty: 'advanced',
    topic: 'tenses',
    type: 'multiple-choice',
    question: 'Choose the correct sequence of tenses:',
    options: [
      'If she will come, we will start.',
      'If she came, we will start.',
      'If she comes, we will start.',
      'If she would come, we start.'
    ],
    correct: 2,
    explanation: 'In real conditionals, use present in the if-clause and future in the main clause.'
  },
  {
    id: 'h5',
    difficulty: 'advanced',
    topic: 'parts-of-speech',
    type: 'fill-blank',
    question: 'Fill in with the correct article: "He is ___ honest man."',
    answer: ['an'],
    explanation: 'Use "an" before vowel sounds; "honest" begins with a vowel sound.'
  },

  // More items to ensure coverage and randomness
  { id: 'e7', difficulty: 'easy', topic: 'parts-of-speech', type: 'multiple-choice', question: 'Which word is an adjective?', options: ['run', 'beautiful', 'quickly', 'song'], correct: 1, explanation: 'Adjectives describe nouns.' },
  { id: 'm8', difficulty: 'intermediate', topic: 'punctuation', type: 'multiple-choice', question: 'Which sentence uses quotation marks correctly?', options: ['She said, "Hello."', 'She said "Hello".', 'She said, "Hello".', 'She said, Hello.'], correct: 0, explanation: 'Periods go inside closing quotation marks in AmE.' },
  { id: 'h6', difficulty: 'advanced', topic: 'sentences', type: 'multiple-choice', question: 'Choose the correctly punctuated nonrestrictive clause:', options: ['My brother who lives in Rome is visiting.', 'My brother, who lives in Rome is visiting.', 'My brother, who lives in Rome, is visiting.', 'My brother who lives in Rome, is visiting.'], correct: 2, explanation: 'Nonrestrictive (extra) information is set off by commas.' },
  { id: 'm9', difficulty: 'intermediate', topic: 'tenses', type: 'multiple-choice', question: 'Which is Past Continuous?', options: ['She is reading', 'She reads', 'She was reading', 'She has read'], correct: 2, explanation: 'Past Continuous: was/were + -ing.' },
  { id: 'e8', difficulty: 'easy', topic: 'vocabulary', type: 'fill-blank', question: 'Fill in: "The opposite of hot is ___."', answer: ['cold'], explanation: 'An antonym is a word with the opposite meaning.' },
  { id: 'm10', difficulty: 'intermediate', topic: 'parts-of-speech', type: 'multiple-choice', question: 'Select the pronoun that agrees: "Each of the students brought ___ book."', options: ['their', 'his or her', 'they', 'them'], correct: 1, explanation: 'Formal agreement uses singular antecedent: "his or her".' },
  { id: 'h7', difficulty: 'advanced', topic: 'punctuation', type: 'multiple-choice', question: 'Choose the correct colon usage:', options: ['I need: milk and bread.', 'I need the following: milk and bread.', 'I need the following milk: and bread.', 'I need, the following: milk and bread.'], correct: 1, explanation: 'Use a colon after an independent clause to introduce a list.' },
];
