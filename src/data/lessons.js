export const topics = [
  {
    id: 'parts-of-speech',
    title: 'Parts of Speech',
    description: 'Learn about nouns, verbs, adjectives, and more',
    icon: '📚',
    color: 'from-blue-400 to-blue-600',
    lessons: 8,
  },
  {
    id: 'punctuation',
    title: 'Punctuation',
    description: 'Master commas, periods, apostrophes and more',
    icon: '✏️',
    color: 'from-purple-400 to-purple-600',
    lessons: 6,
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary',
    description: 'Build your essential word knowledge',
    icon: '📖',
    color: 'from-pink-400 to-pink-600',
    lessons: 10,
  },
  {
    id: 'sentences',
    title: 'Sentence Structure',
    description: 'Understand simple, compound, and complex sentences',
    icon: '🔤',
    color: 'from-orange-400 to-orange-600',
    lessons: 7,
  },
  {
    id: 'tenses',
    title: 'Verb Tenses',
    description: 'Master present, past, and future tenses',
    icon: '⏰',
    color: 'from-green-400 to-green-600',
    lessons: 12,
  },
  {
    id: 'listening',
    title: 'Listening Skills',
    description: 'Develop gist and detail listening strategies',
    icon: '🎧',
    color: 'from-sky-400 to-sky-600',
    lessons: 4,
  },
  {
    id: 'speaking',
    title: 'Speaking Skills',
    description: 'Practice fluency, accuracy, and pronunciation',
    icon: '🗣️',
    color: 'from-amber-400 to-orange-600',
    lessons: 4,
  },
  {
    id: 'reading',
    title: 'Reading Skills',
    description: 'Build skimming, scanning, and inference',
    icon: '📘',
    color: 'from-indigo-400 to-indigo-600',
    lessons: 4,
  },
  {
    id: 'writing',
    title: 'Writing Skills',
    description: 'Organize paragraphs with cohesion and clarity',
    icon: '✍️',
    color: 'from-rose-400 to-rose-600',
    lessons: 4,
  },
  {
    id: 'lesson-preparation',
    title: 'Lesson Preparation',
    description: 'Plan objectives, staging, and classroom activities',
    icon: '📝',
    color: 'from-teal-400 to-teal-600',
    lessons: 5,
  },
];

export const lessonsData = {
  'parts-of-speech': [
    {
      id: 1,
      title: 'Nouns - The Basics',
      description: 'Learn what nouns are and how to identify them',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which of these words is a noun?',
          options: ['run', 'beautiful', 'cat', 'quickly'],
          correct: 2,
          explanation: 'A noun is a word that names a person, place, thing, or idea. "Cat" is a thing, so it\'s a noun.',
        },
        {
          type: 'multiple-choice',
          question: 'Identify the noun in this sentence: "The teacher wrote on the board."',
          options: ['wrote', 'teacher', 'on', 'the'],
          correct: 1,
          explanation: '"Teacher" is a noun because it names a person.',
        },
        {
          type: 'fill-blank',
          question: 'Fill in the blank with a noun: "The ___ is very tall."',
          answer: ['building', 'tree', 'man', 'tower', 'mountain', 'giraffe'],
          explanation: 'Any word that names a thing or person works here.',
        },
        {
          type: 'multiple-choice',
          question: 'Which sentence contains a proper noun?',
          options: [
            'The dog barked loudly.',
            'She went to the store.',
            'London is a beautiful city.',
            'He likes pizza.'
          ],
          correct: 2,
          explanation: '"London" is a proper noun because it\'s the specific name of a city and is capitalized.',
        },
      ],
    },
    {
      id: 2,
      title: 'Verbs - Action Words',
      description: 'Discover action and linking verbs',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which word is a verb?',
          options: ['happy', 'jump', 'car', 'blue'],
          correct: 1,
          explanation: 'A verb is an action word. "Jump" describes an action.',
        },
        {
          type: 'multiple-choice',
          question: 'Find the verb: "Sarah sings beautifully."',
          options: ['Sarah', 'sings', 'beautifully', 'none'],
          correct: 1,
          explanation: '"Sings" is the action word in this sentence.',
        },
        {
          type: 'fill-blank',
          question: 'Complete the sentence with a verb: "The children ___ in the park."',
          answer: ['play', 'run', 'walk', 'jump', 'laugh', 'dance'],
          explanation: 'Any action word that makes sense in the context works here.',
        },
        {
          type: 'multiple-choice',
          question: 'Which is a linking verb?',
          options: ['run', 'jump', 'is', 'eat'],
          correct: 2,
          explanation: '"Is" is a linking verb that connects the subject to more information about it.',
        },
      ],
    },
    {
      id: 3,
      title: 'Adjectives',
      description: 'Learn describing words',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which word is an adjective?',
          options: ['run', 'beautiful', 'quickly', 'dog'],
          correct: 1,
          explanation: 'An adjective describes a noun. "Beautiful" describes how something looks.',
        },
        {
          type: 'multiple-choice',
          question: 'Find the adjective: "The red car is fast."',
          options: ['car', 'red', 'is', 'fast'],
          correct: 1,
          explanation: '"Red" describes the car, making it an adjective.',
        },
        {
          type: 'fill-blank',
          question: 'Add an adjective: "The ___ flower smells nice."',
          answer: ['beautiful', 'pretty', 'red', 'yellow', 'pink', 'lovely', 'fresh'],
          explanation: 'Any word that describes the flower works here.',
        },
        {
          type: 'multiple-choice',
          question: 'How many adjectives are in: "The small, brown dog is friendly"?',
          options: ['1', '2', '3', '4'],
          correct: 2,
          explanation: 'There are 3 adjectives: "small", "brown", and "friendly".',
        },
      ],
    },
    {
      id: 4,
      title: 'Adverbs',
      description: 'Words that modify verbs and adjectives',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which word is an adverb?',
          options: ['quick', 'quickly', 'quickness', 'quicker'],
          correct: 1,
          explanation: 'Adverbs often end in -ly and describe how an action is done.',
        },
        {
          type: 'multiple-choice',
          question: 'Find the adverb: "She speaks softly."',
          options: ['She', 'speaks', 'softly', 'none'],
          correct: 2,
          explanation: '"Softly" describes how she speaks, making it an adverb.',
        },
        {
          type: 'fill-blank',
          question: 'Complete with an adverb: "He ran ___."',
          answer: ['quickly', 'fast', 'slowly', 'carefully', 'happily'],
          explanation: 'Adverbs describe how the action was performed.',
        },
        {
          type: 'multiple-choice',
          question: 'What does the adverb modify in: "The very tall building"?',
          options: ['building', 'tall', 'the', 'none'],
          correct: 1,
          explanation: '"Very" modifies the adjective "tall", showing intensity.',
        },
      ],
    },
    {
      id: 5,
      title: 'Pronouns',
      description: 'Replacing nouns with pronouns',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which word is a pronoun?',
          options: ['run', 'they', 'beautiful', 'book'],
          correct: 1,
          explanation: 'Pronouns replace nouns. "They" can replace plural nouns like "students".',
        },
        {
          type: 'multiple-choice',
          question: 'Which pronoun correctly replaces "Maria"?',
          options: ['he', 'she', 'they', 'it'],
          correct: 1,
          explanation: 'Use "she" to replace the singular noun "Maria".',
        },
        {
          type: 'fill-blank',
          question: 'Fill in the blank: "___ are going to the park."',
          answer: ['they', 'we', 'you'],
          explanation: 'Subject pronouns like "they", "we", and "you" can be used before a verb.',
        },
        {
          type: 'multiple-choice',
          question: 'Identify the possessive pronoun: "The book is mine."',
          options: ['The', 'book', 'is', 'mine'],
          correct: 3,
          explanation: '"Mine" is a possessive pronoun that shows ownership.',
        },
      ],
    },
    {
      id: 6,
      title: 'Prepositions',
      description: 'Words that show relationships',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which of the following is a preposition?',
          options: ['run', 'under', 'quickly', 'happy'],
          correct: 1,
          explanation: 'Prepositions (e.g., under, in, on) show relationships in time or space.',
        },
        {
          type: 'multiple-choice',
          question: 'Choose the correct preposition: "The keys are ___ the table."',
          options: ['blue', 'under', 'happily', 'fast'],
          correct: 1,
          explanation: 'We use "under" to show location below something.',
        },
        {
          type: 'fill-blank',
          question: 'Fill in: "She sat ___ the chair."',
          answer: ['on', 'in'],
          explanation: 'We usually say "sit on the chair" (surface) but "sit in the armchair" is also used.',
        },
      ],
    },
    {
      id: 7,
      title: 'Conjunctions',
      description: 'Joining words, phrases, and clauses',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which word is a coordinating conjunction?',
          options: ['because', 'but', 'although', 'if'],
          correct: 1,
          explanation: 'FANBOYS: For, And, Nor, But, Or, Yet, So are coordinating conjunctions.',
        },
        {
          type: 'fill-blank',
          question: 'Complete the sentence: "I wanted to go, ___ it was raining."',
          answer: ['but', 'yet'],
          explanation: 'Use "but/yet" to contrast two independent clauses.',
        },
        {
          type: 'multiple-choice',
          question: 'Which sentence correctly joins two independent clauses?',
          options: [
            'I studied because I had a test.',
            'I studied, but I was still nervous.',
            'I studied when I had time.',
            'I studied although I was tired.'
          ],
          correct: 1,
          explanation: 'Coordinating conjunctions (e.g., "but") join two independent clauses with a comma.',
        },
      ],
    },
    {
      id: 8,
      title: 'Articles & Determiners',
      description: 'Using a/an/the correctly',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence uses the article correctly?',
          options: ['I saw an apple.', 'I saw a apple.', 'I saw the an apple.', 'I saw a an apple.'],
          correct: 0,
          explanation: 'Use "an" before vowel sounds (an apple).',
        },
        {
          type: 'multiple-choice',
          question: 'Choose the correct article: "She is ___ honest person."',
          options: ['a', 'an', 'the', 'no article'],
          correct: 1,
          explanation: '"Honest" starts with a vowel sound, so we use "an".',
        },
        {
          type: 'fill-blank',
          question: 'Fill in: "I bought ___ umbrella."',
          answer: ['an'],
          explanation: 'Use "an" before the vowel sound in "umbrella".',
        },
      ],
    },
  ],
  'punctuation': [
    {
      id: 1,
      title: 'Periods and Capital Letters',
      description: 'Learn to end sentences correctly',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence is correctly punctuated?',
          options: [
            'i went to the store',
            'I went to the store',
            'I went to the store.',
            'i went to the store.'
          ],
          correct: 2,
          explanation: 'Sentences should start with a capital letter and end with a period.',
        },
        {
          type: 'multiple-choice',
          question: 'When do we use a period?',
          options: [
            'At the end of a statement',
            'At the end of a question',
            'In the middle of a sentence',
            'Never'
          ],
          correct: 0,
          explanation: 'Periods are used at the end of declarative sentences (statements).',
        },
        {
          type: 'multiple-choice',
          question: 'Which needs a capital letter?',
          options: [
            'The middle of a sentence',
            'After a comma',
            'The first word of a sentence',
            'Every noun'
          ],
          correct: 2,
          explanation: 'The first word of every sentence must be capitalized.',
        },
      ],
    },
    {
      id: 2,
      title: 'Question Marks',
      description: 'Using question marks correctly',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence needs a question mark?',
          options: [
            'I love ice cream',
            'What is your name',
            'She is happy',
            'We are going home'
          ],
          correct: 1,
          explanation: 'Questions end with a question mark.',
        },
        {
          type: 'multiple-choice',
          question: 'Which is correct?',
          options: [
            'How are you.',
            'How are you?',
            'How are you!',
            'how are you?'
          ],
          correct: 1,
          explanation: 'Questions start with a capital and end with a question mark.',
        },
        {
          type: 'multiple-choice',
          question: 'Identify the interrogative sentence:',
          options: [
            'Close the door.',
            'Where is my book?',
            'The sky is blue.',
            'What a beautiful day!'
          ],
          correct: 1,
          explanation: 'An interrogative sentence asks a question and ends with a question mark.',
        },
      ],
    },
    {
      id: 3,
      title: 'Commas in Lists',
      description: 'Using commas to separate items',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence uses commas correctly?',
          options: [
            'I like apples oranges and bananas.',
            'I like apples, oranges, and bananas.',
            'I like, apples oranges and bananas.',
            'I like apples oranges, and bananas.'
          ],
          correct: 1,
          explanation: 'Use commas to separate items in a list.',
        },
        {
          type: 'multiple-choice',
          question: 'Where should commas go? "She bought bread milk eggs and cheese"',
          options: [
            'After bread, milk, and eggs',
            'After bread, eggs, and cheese',
            'After She, bought, and bread',
            'No commas needed'
          ],
          correct: 0,
          explanation: 'Commas separate each item in a list.',
        },
      ],
    },
    {
      id: 4,
      title: 'Apostrophes',
      description: 'Contractions and possessives',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which uses an apostrophe correctly?',
          options: [
            "Its a beautiful day",
            "It's a beautiful day",
            "Its' a beautiful day",
            "I'ts a beautiful day"
          ],
          correct: 1,
          explanation: "It's means 'it is' - the apostrophe shows the missing letter.",
        },
        {
          type: 'multiple-choice',
          question: 'Show possession: "The toy belongs to the dog"',
          options: [
            "The dogs toy",
            "The dog's toy",
            "The dogs' toy",
            "The dog toy's"
          ],
          correct: 1,
          explanation: "Use 's after a singular noun to show possession.",
        },
        {
          type: 'multiple-choice',
          question: 'Which contraction is correct?',
          options: [
            "do'nt",
            "dont'",
            "don't",
            "do'not"
          ],
          correct: 2,
          explanation: "Don't is the contraction of 'do not' - the apostrophe replaces the missing letter.",
        },
      ],
    },
    {
      id: 5,
      title: 'Commas with Clauses',
      description: 'Introductory elements and compound sentences',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence is correctly punctuated?',
          options: [
            'When it rains we read books.',
            'When it rains, we read books.',
            'When it rains we, read books.',
            'When it rains we read, books.'
          ],
          correct: 1,
          explanation: 'Use a comma after an introductory clause.',
        },
        {
          type: 'multiple-choice',
          question: 'Where should the comma go: "I wanted to go but it was late"?',
          options: [
            'I wanted to go, but it was late.',
            'I wanted, to go but it was late.',
            'I wanted to go but, it was late.',
            'No comma needed.'
          ],
          correct: 0,
          explanation: 'Use a comma before a coordinating conjunction that joins two independent clauses.',
        },
      ],
    },
    {
      id: 6,
      title: 'Semicolons and Colons',
      description: 'Joining clauses and introducing lists',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence uses a semicolon correctly?',
          options: [
            'I brought a jacket; because it was cold.',
            'I brought a jacket; it was cold.',
            'I brought a jacket, it was cold.',
            'I brought; a jacket it was cold.'
          ],
          correct: 1,
          explanation: 'Use a semicolon to join two closely related independent clauses without a conjunction.',
        },
        {
          type: 'multiple-choice',
          question: 'Which sentence correctly uses a colon to introduce a list?',
          options: [
            'I need: milk, bread, and eggs.',
            'I need milk, bread, and: eggs.',
            'I need the following: milk, bread, and eggs.',
            'I: need milk, bread, and eggs.'
          ],
          correct: 2,
          explanation: 'Use a colon after an independent clause to introduce a list.',
        },
      ],
    },
    {
      id: 7,
      title: 'Quotation Marks and Dialogue',
      description: 'Punctuating speech correctly',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence is correctly punctuated?',
          options: [
            'She said, "Hello".',
            'She said "Hello".',
            'She said, "Hello."',
            'She said, hello.'
          ],
          correct: 2,
          explanation: 'In American English, periods go inside the quotation marks.',
        },
        {
          type: 'multiple-choice',
          question: 'Where should the question mark go?',
          options: [
            'He asked, "Are you okay"?',
            'He asked, "Are you okay?"',
            'He asked, ?"Are you okay"',
            'He asked? "Are you okay"'
          ],
          correct: 1,
          explanation: 'Question marks go inside the quotation marks if they are part of the quoted question.',
        },
      ],
    },
  ],
  'vocabulary': [
    {
      id: 1,
      title: 'Synonyms',
      description: 'Words with similar meanings',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which word is a synonym for "happy"?',
          options: ['sad', 'joyful', 'angry', 'tired'],
          correct: 1,
          explanation: 'Synonyms are words with similar meanings. "Joyful" means the same as "happy".',
        },
        {
          type: 'multiple-choice',
          question: 'Find the synonym for "big":',
          options: ['small', 'tiny', 'large', 'little'],
          correct: 2,
          explanation: '"Large" has the same meaning as "big".',
        },
        {
          type: 'multiple-choice',
          question: 'Which is a synonym for "beautiful"?',
          options: ['ugly', 'pretty', 'mean', 'cold'],
          correct: 1,
          explanation: '"Pretty" and "beautiful" both describe something attractive.',
        },
      ],
    },
    {
      id: 2,
      title: 'Antonyms',
      description: 'Words with opposite meanings',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which word is an antonym for "hot"?',
          options: ['warm', 'cold', 'heat', 'fire'],
          correct: 1,
          explanation: 'Antonyms are opposites. "Cold" is the opposite of "hot".',
        },
        {
          type: 'multiple-choice',
          question: 'Find the antonym for "fast":',
          options: ['quick', 'rapid', 'slow', 'speedy'],
          correct: 2,
          explanation: '"Slow" is the opposite of "fast".',
        },
        {
          type: 'multiple-choice',
          question: 'What is the opposite of "easy"?',
          options: ['simple', 'difficult', 'quick', 'soft'],
          correct: 1,
          explanation: '"Difficult" or "hard" is the opposite of "easy".',
        },
      ],
    },
    {
      id: 3,
      title: 'Prefixes',
      description: 'Word parts added to the beginning',
      questions: [
        {
          type: 'multiple-choice',
          question: 'What does "un-" mean in "unhappy"?',
          options: ['very', 'not', 'more', 'again'],
          correct: 1,
          explanation: 'The prefix "un-" means "not". Unhappy means not happy.',
        },
        {
          type: 'multiple-choice',
          question: 'What does "re-" mean in "rewrite"?',
          options: ['not', 'before', 'again', 'wrong'],
          correct: 2,
          explanation: '"Re-" means "again". Rewrite means to write again.',
        },
        {
          type: 'multiple-choice',
          question: 'Which word means "not possible"?',
          options: ['repossible', 'impossible', 'dispossible', 'prepossible'],
          correct: 1,
          explanation: '"Im-" or "in-" means "not". Impossible means not possible.',
        },
      ],
    },
    {
      id: 4,
      title: 'Suffixes',
      description: 'Word parts added to the end',
      questions: [
        {
          type: 'multiple-choice',
          question: 'What does "-ful" mean in "beautiful"?',
          options: ['without', 'full of', 'not', 'before'],
          correct: 1,
          explanation: '"-ful" means "full of". Beautiful means full of beauty.',
        },
        {
          type: 'multiple-choice',
          question: 'What does "-less" mean in "helpless"?',
          options: ['full of', 'without', 'more', 'very'],
          correct: 1,
          explanation: '"-less" means "without". Helpless means without help.',
        },
        {
          type: 'multiple-choice',
          question: 'Which suffix makes a word mean "one who does"?',
          options: ['-less', '-ful', '-er', '-ed'],
          correct: 2,
          explanation: '"-er" means "one who does". A teacher is one who teaches.',
        },
      ],
    },
    {
      id: 5,
      title: 'Context Clues',
      description: 'Infer meaning from context',
      questions: [
        {
          type: 'multiple-choice',
          question: 'After winning the match, she was elated. "Elated" most nearly means:',
          options: ['very happy', 'very angry', 'very tired', 'very quiet'],
          correct: 0,
          explanation: 'Context suggests a positive feeling; "elated" means very happy.',
        },
        {
          type: 'multiple-choice',
          question: 'In the frigid air, we could see our breath. "Frigid" means:',
          options: ['very hot', 'very cold', 'noisy', 'humid'],
          correct: 1,
          explanation: 'You can see your breath when it is very cold.',
        },
      ],
    },
    {
      id: 6,
      title: 'Collocations',
      description: 'Words that naturally go together',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Choose the natural collocation:',
          options: ['do a decision', 'make a decision', 'create a decision', 'build a decision'],
          correct: 1,
          explanation: 'We say "make a decision".',
        },
        {
          type: 'multiple-choice',
          question: 'Which is more natural?',
          options: ['strong rain', 'heavy rain', 'big rain', 'powerful rain'],
          correct: 1,
          explanation: 'The common collocation is "heavy rain".',
        },
        {
          type: 'fill-blank',
          question: 'Fill in: "Please ___ a photo of the document."',
          answer: ['take'],
          explanation: 'The collocation is "take a photo".',
        },
      ],
    },
    {
      id: 7,
      title: 'Homophones',
      description: 'Words that sound alike but differ in meaning',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Choose the correct word: "I will ___ you later."',
          options: ['see', 'sea', 'cee', 'cee.'],
          correct: 0,
          explanation: '"See" (to look) vs. "sea" (ocean).',
        },
        {
          type: 'multiple-choice',
          question: 'Choose the correct word: "___ going to the park."',
          options: ["Their", "They're", "There", "Theyre"],
          correct: 1,
          explanation: '"They\'re" = they are.',
        },
        {
          type: 'fill-blank',
          question: 'Fill in: "I left my keys over ___."',
          answer: ['there'],
          explanation: '"There" indicates a place.',
        },
      ],
    },
    {
      id: 8,
      title: 'Word Roots',
      description: 'Understanding common roots and prefixes',
      questions: [
        {
          type: 'multiple-choice',
          question: 'The root "bio" in "biology" means:',
          options: ['earth', 'life', 'water', 'sound'],
          correct: 1,
          explanation: '"Bio" means life.',
        },
        {
          type: 'multiple-choice',
          question: 'The prefix "tele-" (e.g., telephone, telescope) means:',
          options: ['near', 'far', 'small', 'light'],
          correct: 1,
          explanation: '"Tele-" means far.',
        },
        {
          type: 'multiple-choice',
          question: 'Which word relates to writing?',
          options: ['autograph', 'autobiography', 'photograph', 'geography'],
          correct: 0,
          explanation: 'An autograph is a person\'s own written signature ("graph" = write).',
        },
      ],
    },
  ],
  'sentences': [
    {
      id: 1,
      title: 'Simple Sentences',
      description: 'Understanding basic sentence structure',
      questions: [
        {
          type: 'multiple-choice',
          question: 'A simple sentence has:',
          options: [
            'One subject and one verb',
            'Two subjects and two verbs',
            'No verb',
            'Only adjectives'
          ],
          correct: 0,
          explanation: 'A simple sentence has one subject and one verb forming a complete thought.',
        },
        {
          type: 'multiple-choice',
          question: 'Which is a simple sentence?',
          options: [
            'The dog barks.',
            'The dog barks and the cat meows.',
            'When the dog barks.',
            'Because the dog barks.'
          ],
          correct: 0,
          explanation: '"The dog barks" has one subject (dog) and one verb (barks).',
        },
        {
          type: 'multiple-choice',
          question: 'Identify the subject in: "Birds fly."',
          options: ['fly', 'Birds', 'both', 'neither'],
          correct: 1,
          explanation: 'The subject is who or what the sentence is about. "Birds" is the subject.',
        },
      ],
    },
    {
      id: 2,
      title: 'Compound Sentences',
      description: 'Joining two independent clauses',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is a compound sentence?',
          options: [
            'I like pizza.',
            'I like pizza, and she likes pasta.',
            'When I eat pizza.',
            'The delicious pizza.'
          ],
          correct: 1,
          explanation: 'A compound sentence joins two complete thoughts with a conjunction like "and".',
        },
        {
          type: 'multiple-choice',
          question: 'Which conjunction can join compound sentences?',
          options: ['because', 'but', 'when', 'although'],
          correct: 1,
          explanation: 'FANBOYS (For, And, Nor, But, Or, Yet, So) join compound sentences.',
        },
        {
          type: 'multiple-choice',
          question: 'Which is correct punctuation for a compound sentence?',
          options: [
            'I ran and I jumped.',
            'I ran, and I jumped.',
            'I ran and, I jumped.',
            'I ran; I jumped'
          ],
          correct: 1,
          explanation: 'Use a comma before the conjunction in a compound sentence.',
        },
      ],
    },
    {
      id: 3,
      title: 'Complex Sentences',
      description: 'Sentences with dependent clauses',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is a complex sentence?',
          options: [
            'I went home.',
            'I went home, and I ate dinner.',
            'When I got home, I ate dinner.',
            'I went home quickly.'
          ],
          correct: 2,
          explanation: 'A complex sentence has an independent clause and a dependent clause.',
        },
        {
          type: 'multiple-choice',
          question: 'Which word often starts a dependent clause?',
          options: ['and', 'because', 'but', 'so'],
          correct: 1,
          explanation: 'Words like "because", "when", "if" start dependent clauses.',
        },
        {
          type: 'multiple-choice',
          question: 'Identify the dependent clause: "Although it rained, we played outside."',
          options: [
            'we played outside',
            'Although it rained',
            'it rained',
            'we played'
          ],
          correct: 1,
          explanation: '"Although it rained" cannot stand alone - it\'s dependent on the main clause.',
        },
      ],
    },
    {
      id: 4,
      title: 'Sentence Fragments',
      description: 'Identifying incomplete sentences',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is a sentence fragment?',
          options: [
            'She runs every day.',
            'Running every day.',
            'She likes running.',
            'Running is fun.'
          ],
          correct: 1,
          explanation: '"Running every day" is not a complete thought - it lacks a subject.',
        },
        {
          type: 'multiple-choice',
          question: 'Which is a complete sentence?',
          options: [
            'When I go to the store.',
            'Because it is cold.',
            'The cold weather.',
            'It is cold.'
          ],
          correct: 3,
          explanation: '"It is cold" has a subject and verb and expresses a complete thought.',
        },
      ],
    },
    {
      id: 5,
      title: 'Run-ons and Comma Splices',
      description: 'Identify and correct common errors',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is a comma splice?',
          options: [
            'I went home, I slept.',
            'I went home and I slept.',
            'I went home. I slept.',
            'After I went home, I slept.'
          ],
          correct: 0,
          explanation: 'Two independent clauses joined with only a comma is a comma splice.',
        },
        {
          type: 'multiple-choice',
          question: 'Choose the best fix:',
          options: [
            'I went home, I slept.',
            'I went home; I slept.',
            'I went home: I slept.',
            'I went home, because I slept.'
          ],
          correct: 1,
          explanation: 'Use a semicolon or a conjunction to correctly join two independent clauses.',
        },
        {
          type: 'fill-blank',
          question: 'Fill in: "I wanted to go, ___ it was raining."',
          answer: ['but', 'yet'],
          explanation: 'Use a coordinating conjunction to join the clauses correctly.',
        },
      ],
    },
    {
      id: 6,
      title: 'Subject-Verb Agreement',
      description: 'Singular and plural agreement rules',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Choose the correct sentence:',
          options: [
            'The list of items are on the desk.',
            'The list of items is on the desk.',
            'The list of items be on the desk.',
            'The list of items were on the desk.'
          ],
          correct: 1,
          explanation: 'The subject is "list" (singular), so use "is".',
        },
        {
          type: 'multiple-choice',
          question: 'Neither of the students ___ present.',
          options: ['is', 'are', 'were', 'be'],
          correct: 0,
          explanation: 'With "neither", use a singular verb: "is".',
        },
        {
          type: 'fill-blank',
          question: 'Fill in: "The news ___ good today."',
          answer: ['is'],
          explanation: '"News" is singular in form and takes "is".',
        },
      ],
    },
    {
      id: 7,
      title: 'Parallel Structure',
      description: 'Keep grammatical forms consistent',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence uses parallel structure?',
          options: [
            'She likes hiking, to swim, and biking.',
            'She likes hiking, swimming, and biking.',
            'She likes to hike, swimming, and to bike.',
            'She likes hike, swim, and biking.'
          ],
          correct: 1,
          explanation: 'Use the same grammatical form for items in a series.',
        },
        {
          type: 'multiple-choice',
          question: 'Choose the best revision:',
          options: [
            'He wanted to learn, practicing, and to teach.',
            'He wanted to learn, to practice, and to teach.',
            'He wanted learning, practicing, and teach.',
            'He wanted to learn, to practice, and teaching.'
          ],
          correct: 1,
          explanation: 'All verbs use the "to + base" form in a parallel structure.',
        },
        {
          type: 'fill-blank',
          question: 'Fill in: "He wanted to learn, to practice, and to ___."',
          answer: ['teach', 'improve', 'succeed'],
          explanation: 'Maintain parallel structure with the "to + base" form.',
        },
      ],
    },
    {
      id: 8,
      title: 'Clauses and Phrases',
      description: 'Identify dependent clauses and phrases',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is a dependent clause?',
          options: ['because I was tired', 'I went home', 'the red car', 'books on the table'],
          correct: 0,
          explanation: 'A dependent clause has a subject and verb but cannot stand alone.',
        },
        {
          type: 'multiple-choice',
          question: 'Which is a phrase (not a clause)?',
          options: ['when I arrived', 'since it rained', 'after the movie', 'because we were late'],
          correct: 2,
          explanation: '"After the movie" has no verb; it\'s a prepositional phrase.',
        },
        {
          type: 'fill-blank',
          question: 'Fill in: "___ you arrive, call me."',
          answer: ['When', 'When'],
          explanation: 'Use a subordinating conjunction like "When" to start a dependent clause.',
        },
      ],
    },
  ],
  'tenses': [
    {
      id: 1,
      title: 'Simple Present Tense',
      description: 'Actions happening now or regularly',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which verb is in simple present tense?',
          options: ['walked', 'walk', 'walking', 'will walk'],
          correct: 1,
          explanation: 'Simple present uses the base form of the verb (or +s for he/she/it).',
        },
        {
          type: 'multiple-choice',
          question: 'Choose the correct form: "She ___ to school every day."',
          options: ['go', 'goes', 'going', 'went'],
          correct: 1,
          explanation: 'Use "goes" (with -s) for he/she/it in simple present.',
        },
        {
          type: 'multiple-choice',
          question: 'Which sentence is in simple present?',
          options: [
            'I am eating lunch.',
            'I eat lunch at noon.',
            'I ate lunch.',
            'I will eat lunch.'
          ],
          correct: 1,
          explanation: 'Simple present describes habits or facts: "I eat lunch at noon."',
        },
      ],
    },
    {
      id: 2,
      title: 'Present Continuous',
      description: 'Actions happening right now',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is present continuous?',
          options: [
            'I read books.',
            'I am reading a book.',
            'I read a book yesterday.',
            'I will read a book.'
          ],
          correct: 1,
          explanation: 'Present continuous uses "am/is/are + verb-ing" for actions happening now.',
        },
        {
          type: 'multiple-choice',
          question: 'Complete: "They ___ playing soccer right now."',
          options: ['is', 'are', 'am', 'be'],
          correct: 1,
          explanation: 'Use "are" with plural subjects (they) in present continuous.',
        },
        {
          type: 'multiple-choice',
          question: 'When do we use present continuous?',
          options: [
            'For actions happening right now',
            'For past actions',
            'For future actions only',
            'For completed actions'
          ],
          correct: 0,
          explanation: 'Present continuous describes actions in progress at the moment of speaking.',
        },
      ],
    },
    {
      id: 3,
      title: 'Simple Past Tense',
      description: 'Actions completed in the past',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which verb is in simple past?',
          options: ['walk', 'walked', 'walking', 'will walk'],
          correct: 1,
          explanation: 'Simple past uses the -ed form (for regular verbs) or irregular past forms.',
        },
        {
          type: 'multiple-choice',
          question: 'Choose the correct past form: "Yesterday, I ___ to the park."',
          options: ['go', 'goes', 'went', 'going'],
          correct: 2,
          explanation: '"Went" is the irregular past form of "go".',
        },
        {
          type: 'multiple-choice',
          question: 'Which is correct?',
          options: [
            'I see him yesterday.',
            'I saw him yesterday.',
            'I seeing him yesterday.',
            'I sees him yesterday.'
          ],
          correct: 1,
          explanation: '"Saw" is the past tense of "see". Use it with time words like "yesterday".',
        },
      ],
    },
    {
      id: 4,
      title: 'Simple Future Tense',
      description: 'Actions that will happen',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which shows future tense?',
          options: [
            'I go to school.',
            'I went to school.',
            'I will go to school.',
            'I am going to school.'
          ],
          correct: 2,
          explanation: 'Simple future uses "will + base verb" to talk about future actions.',
        },
        {
          type: 'multiple-choice',
          question: 'Complete: "Tomorrow, she ___ visit her grandmother."',
          options: ['will', 'is', 'was', 'were'],
          correct: 0,
          explanation: 'Use "will" before the base verb for simple future tense.',
        },
        {
          type: 'multiple-choice',
          question: 'Which is NOT future tense?',
          options: [
            'I will study tonight.',
            'She is going to travel.',
            'They are leaving tomorrow.',
            'He worked yesterday.'
          ],
          correct: 3,
          explanation: '"He worked yesterday" is past tense. The others express future actions.',
        },
      ],
    },
    {
      id: 5,
      title: 'Present Perfect',
      description: 'Actions connected to the present',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is present perfect?',
          options: [
            'I eat breakfast.',
            'I ate breakfast.',
            'I have eaten breakfast.',
            'I will eat breakfast.'
          ],
          correct: 2,
          explanation: 'Present perfect uses "have/has + past participle".',
        },
        {
          type: 'multiple-choice',
          question: 'Complete: "She ___ already finished her homework."',
          options: ['have', 'has', 'had', 'having'],
          correct: 1,
          explanation: 'Use "has" with he/she/it in present perfect.',
        },
        {
          type: 'multiple-choice',
          question: 'When do we use present perfect?',
          options: [
            'For actions at a specific time in the past',
            'For actions with present relevance',
            'For actions happening now',
            'For future plans'
          ],
          correct: 1,
          explanation: 'Present perfect connects past actions to the present moment.',
        },
      ],
    },
    {
      id: 6,
      title: 'Present Perfect Continuous',
      description: 'have/has been + -ing for ongoing actions',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which sentence is in present perfect continuous?',
          options: [
            'I work here.',
            'I have worked here.',
            'I have been working here.',
            'I am working here.'
          ],
          correct: 2,
          explanation: 'Present perfect continuous uses have/has been + verb-ing.',
        },
        {
          type: 'multiple-choice',
          question: 'She ___ been studying for two hours.',
          options: ['has', 'have', 'is', 'was'],
          correct: 0,
          explanation: 'Use "has" with she/he/it.',
        },
        {
          type: 'multiple-choice',
          question: 'We use present perfect continuous for:',
          options: [
            'completed actions at a specific past time',
            'ongoing actions started in the past and continuing now',
            'future plans',
            'permanent states only'
          ],
          correct: 1,
          explanation: 'It links past duration to the present.',
        },
      ],
    },
    {
      id: 7,
      title: 'Past Continuous',
      description: 'was/were + -ing for background actions',
      questions: [
        {
          type: 'multiple-choice',
          question: 'They ___ playing soccer when it started to rain.',
          options: ['was', 'were', 'are', 'be'],
          correct: 1,
          explanation: 'Use "were" with plural subjects in past continuous.',
        },
        {
          type: 'multiple-choice',
          question: 'While I ___ dinner, the phone rang.',
          options: ['cook', 'was cooking', 'am cooking', 'cooked'],
          correct: 1,
          explanation: 'Use past continuous for the longer background action.',
        },
        {
          type: 'multiple-choice',
          question: 'We often use past continuous to:',
          options: ['express habits', 'describe background actions', 'make predictions', 'talk about schedules'],
          correct: 1,
          explanation: 'It sets the scene for another past action.',
        },
      ],
    },
    {
      id: 8,
      title: 'Past Perfect',
      description: 'had + past participle for earlier past',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is past perfect?',
          options: ['I ate.', 'I was eating.', 'I have eaten.', 'I had eaten.'],
          correct: 3,
          explanation: 'Past perfect uses "had + past participle".',
        },
        {
          type: 'multiple-choice',
          question: 'By the time I arrived, the movie had started. Which happened first?',
          options: ['I arrived', 'The movie started', 'They happened together', 'It is unclear'],
          correct: 1,
          explanation: 'Past perfect marks the earlier action in the past.',
        },
      ],
    },
    {
      id: 9,
      title: 'Past Perfect Continuous',
      description: 'had been + -ing for ongoing earlier past',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is past perfect continuous?',
          options: ['I had worked', 'I had been working', 'I was working', 'I have been working'],
          correct: 1,
          explanation: 'Form: had been + verb-ing.',
        },
        {
          type: 'multiple-choice',
          question: 'They ___ been traveling for hours before they stopped.',
          options: ['had', 'have', 'has', 'were'],
          correct: 0,
          explanation: 'Use "had been" for past perfect continuous.',
        },
      ],
    },
    {
      id: 10,
      title: 'Going to (Plans & Evidence)',
      description: 'be going to + base verb',
      questions: [
        {
          type: 'multiple-choice',
          question: 'We ___ going to visit our grandparents this weekend.',
          options: ['is', 'are', 'am', 'be'],
          correct: 1,
          explanation: 'Use "are" with we/you/they.',
        },
        {
          type: 'multiple-choice',
          question: 'We often use "going to" for:',
          options: ['timetables', 'spontaneous decisions', 'plans or present evidence', 'past habits'],
          correct: 2,
          explanation: 'Use for intentions/plans or predictions based on evidence.',
        },
      ],
    },
    {
      id: 11,
      title: 'Future Continuous',
      description: 'will be + -ing for actions in progress at a future time',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Choose the future continuous form:',
          options: ['I will work', 'I will be working', 'I am working', 'I worked'],
          correct: 1,
          explanation: 'Future continuous uses will be + verb-ing.',
        },
      ],
    },
    {
      id: 12,
      title: 'Future Perfect',
      description: 'will have + past participle by a future time',
      questions: [
        {
          type: 'multiple-choice',
          question: 'By next year, I ___ finished my course.',
          options: ['will have', 'will be', 'am', 'have'],
          correct: 0,
          explanation: 'Future perfect uses will have + past participle.',
        },
      ],
    },
  ],
  'listening': [
    {
      id: 1,
      title: 'Listening for Gist',
      description: 'Understand the main idea without focusing on details',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Listening for gist means you should focus on:',
          options: ['Every number and name', 'Overall topic and main idea', 'Exact grammar forms', 'Note every single word'],
          correct: 1,
          explanation: 'Gist listening aims at overall meaning, not details.',
        },
        {
          type: 'multiple-choice',
          question: 'Which task best matches a gist objective?',
          options: ['Tick specific times mentioned', 'Match speakers to professions', 'Choose the best title for the audio', 'Write all numbers you hear'],
          correct: 2,
          explanation: 'Selecting a title checks understanding of the main idea.',
        },
        {
          type: 'fill-blank',
          question: 'For gist listening, avoid trying to understand every ___.',
          answer: ['word'],
          explanation: 'Focus on overall meaning, not individual words.',
        },
      ],
    },
    {
      id: 2,
      title: 'Listening for Detail',
      description: 'Find specific pieces of information',
      questions: [
        {
          type: 'multiple-choice',
          question: 'A detail listening task typically asks you to:',
          options: ['Summarize the main idea', 'Identify exact times or prices', 'Predict content from a title', 'Discuss personal opinions'],
          correct: 1,
          explanation: 'Detail tasks check discrete information like dates, prices, names.',
        },
        {
          type: 'multiple-choice',
          question: 'Before detail listening, it helps to:',
          options: ['Ignore key words', 'Pre-teach critical vocabulary', 'Skip instructions', 'Read the script first'],
          correct: 1,
          explanation: 'Pre-teaching key lexis reduces cognitive load for detail tasks.',
        },
        {
          type: 'fill-blank',
          question: 'Scanning the questions first helps you set a listening ___.',
          answer: ['purpose', 'goal'],
          explanation: 'Knowing what to listen for guides attention.',
        },
      ],
    },
    {
      id: 3,
      title: 'Pre–While–Post Listening',
      description: 'Use lesson staging to support listening success',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is the correct order of listening stages?',
          options: ['While → Post → Pre', 'Pre → While → Post', 'Post → Pre → While', 'While → Pre → Post'],
          correct: 1,
          explanation: 'Pre-activates schema, While engages the audio, Post extends the task.',
        },
        {
          type: 'multiple-choice',
          question: 'A typical pre-listening activity is:',
          options: ['Pronunciation drilling', 'Free discussion on the topic', 'Silent reading', 'Error correction'],
          correct: 1,
          explanation: 'Lead-in discussions activate background knowledge.',
        },
        {
          type: 'fill-blank',
          question: 'Post-listening tasks often involve ___.',
          answer: ['speaking', 'discussion', 'follow-up'],
          explanation: 'Post tasks extend to production (e.g., speaking or writing).',
        },
      ],
    },
    {
      id: 4,
      title: 'Supporting Comprehension',
      description: 'Reduce barriers with scaffolding',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which best supports lower-level listeners?',
          options: ['Faster audio', 'No pre-teaching', 'Graphic organizers (e.g., tables)', 'Immediate testing only'],
          correct: 2,
          explanation: 'Organizers focus attention on key information.',
        },
        {
          type: 'multiple-choice',
          question: 'Chunking the audio means:',
          options: ['Playing it faster', 'Breaking it into short sections', 'Removing key details', 'Changing the topic'],
          correct: 1,
          explanation: 'Short sections allow processing time and repeated listening.',
        },
        {
          type: 'fill-blank',
          question: 'Pre-teaching high-value __ helps with comprehension.',
          answer: ['vocabulary', 'lexis', 'words'],
          explanation: 'Key words reduce cognitive load during listening.',
        },
      ],
    },
  ],
  'speaking': [
    {
      id: 1,
      title: 'Fluency vs Accuracy',
      description: 'Balance communication flow and correctness',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Fluency-focused tasks prioritize:',
          options: ['Error-free grammar', 'Communication flow and speed', 'Silent practice', 'Memorization only'],
          correct: 1,
          explanation: 'Fluency emphasizes speaking without excessive pauses.',
        },
        {
          type: 'multiple-choice',
          question: 'When is delayed correction useful?',
          options: ['During a role-play', 'Before the warmer', 'During instructions', 'While choosing partners'],
          correct: 0,
          explanation: 'Delay feedback to avoid interrupting fluency; note errors for later.',
        },
        {
          type: 'fill-blank',
          question: 'Accuracy work often includes controlled ___.',
          answer: ['practice'],
          explanation: 'Controlled practice (drills, substitution) targets accuracy.',
        },
      ],
    },
    {
      id: 2,
      title: 'Pronunciation Basics',
      description: 'Stress, rhythm, and minimal pairs',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is a minimal pair?',
          options: ['ship/sheep', 'cat/dog', 'big/large', 'eat/ate'],
          correct: 0,
          explanation: 'Minimal pairs differ by one sound (e.g., /ɪ/ vs /iː/).',
        },
        {
          type: 'multiple-choice',
          question: 'Word stress affects:',
          options: ['Meaning and intelligibility', 'Only spelling', 'Only writing', 'None of the above'],
          correct: 0,
          explanation: 'Incorrect stress can hinder understanding.',
        },
        {
          type: 'fill-blank',
          question: "Marking stress with ' helps learners notice ___.",
          answer: ['pronunciation', 'stress'],
          explanation: 'Noticing is key for pronunciation awareness.',
        },
      ],
    },
 
    {
      id: 3,
      title: 'Task Types for Speaking',
      description: 'Pair work, role-plays, and information gaps',
      questions: [
        {
          type: 'multiple-choice',
          question: 'A role-play primarily develops:',
          options: ['Reading speed', 'Pronunciation only', 'Communicative competence', 'Listening only'],
          correct: 2,
          explanation: 'Role-plays simulate real communication and functions.',
        },
        {
          type: 'multiple-choice',
          question: 'Information gap tasks require learners to:',
          options: ['Share missing information to complete a task', 'Read silently', 'Write essays', 'Drill in chorus only'],
          correct: 0,
          explanation: 'They must speak to exchange different pieces of information.',
        },
        {
          type: 'fill-blank',
          question: 'Clear __ are essential before a speaking task.',
          answer: ['instructions'],
          explanation: 'Instructions set expectations and reduce confusion.',
        },
      ],
    },
    {
      id: 4,
      title: 'Feedback & Correction',
      description: 'Use effective feedback techniques',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which supports self-correction?',
          options: ['Eliciting and reformulation', 'Ignoring errors', 'Immediate interruption', 'Only written notes'],
          correct: 0,
          explanation: 'Elicitation prompts learners to notice and repair errors.',
        },
        {
          type: 'multiple-choice',
          question: 'Which is best during fluency practice?',
          options: ['Stop the learner often', 'Delayed feedback after the task', 'Correct every error instantly', 'No feedback'],
          correct: 1,
          explanation: 'Delayed feedback preserves fluency and allows reflective correction.',
        },
        {
          type: 'fill-blank',
          question: 'Use a simple __ chart (e.g., grammar, vocab, pronunciation) for feedback.',
          answer: ['feedback'],
          explanation: 'Tracking errors by category helps targeted feedback.',
        },
      ],
    },
  ],
  'reading': [
    {
      id: 1,
      title: 'Skimming for Main Ideas',
      description: 'Get the gist by reading quickly',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Skimming focuses on:',
          options: ['Every detail', 'Main ideas and overall message', 'Pronunciation', 'Grammar accuracy'],
          correct: 1,
          explanation: 'Skimming = quick reading for the general idea.',
        },
        {
          type: 'multiple-choice',
          question: 'Which task best checks skimming?',
          options: ['Select the best title', 'Underline all dates', 'List all names', 'Copy every adjective'],
          correct: 0,
          explanation: 'Selecting a title tests understanding of main ideas.',
        },
        {
          type: 'fill-blank',
          question: 'Avoid reading every __ when skimming.',
          answer: ['word'],
          explanation: 'Focus on headings, first sentences, and key content.',
        },
      ],
    },
    {
      id: 2,
      title: 'Scanning for Details',
      description: 'Find specific information fast',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Scanning is best for:',
          options: ['Understanding tone', 'Finding dates/figures quickly', 'Summarizing arguments', 'Learning new grammar'],
          correct: 1,
          explanation: 'Scanning targets discrete data like numbers and names.',
        },
        {
          type: 'multiple-choice',
          question: 'Before scanning, you should:',
          options: ['Read everything in order', 'Review the questions first', 'Translate the text completely', 'Skip headings'],
          correct: 1,
          explanation: 'Knowing what to find focuses your search.',
        },
        {
          type: 'fill-blank',
          question: 'Look for __ words to locate details.',
          answer: ['key', 'keywords'],
          explanation: 'Keywords help your eyes scan for targets.',
        },
      ],
    },
    {
      id: 3,
      title: 'Making Inferences',
      description: 'Read between the lines',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Inference questions ask you to:',
          options: ['Quote directly', 'Guess without evidence', 'Use clues to deduce meaning', 'Ignore context'],
          correct: 2,
          explanation: 'Inferencing uses context and prior knowledge.',
        },
        {
          type: 'multiple-choice',
          question: 'A clue for inference might be:',
          options: ['Explicit dates', 'Signal words and tone', 'Pictures only', 'The author\'s name'],
          correct: 1,
          explanation: 'Signal words and tone help deduce implied meaning.',
        },
        {
          type: 'fill-blank',
          question: 'Consider the __ of a sentence to infer meaning.',
          answer: ['context'],
          explanation: 'Context guides logical conclusions.',
        },
      ],
    },
    {
      id: 4,
      title: 'Text Structure',
      description: 'Recognize organization for better comprehension',
      questions: [
        {
          type: 'multiple-choice',
          question: 'A topic sentence is usually found in the:',
          options: ['Middle of the text', 'First line of a paragraph', 'Bibliography', 'Caption'],
          correct: 1,
          explanation: 'The topic sentence often introduces the main idea.',
        },
        {
          type: 'multiple-choice',
          question: 'Headings and subheadings help you:',
          options: ['Write faster', 'Identify organization and key points', 'Pronounce words', 'Memorize grammar rules'],
          correct: 1,
          explanation: 'They signal structure and content focus.',
        },
        {
          type: 'fill-blank',
          question: 'Transitions like "however" or "therefore" signal ___.',
          answer: ['relationships', 'connections', 'contrast', 'cause'],
          explanation: 'Transitions show how ideas are related.',
        },
      ],
    },
  ],
  'writing': [
    {
      id: 1,
      title: 'Paragraph Basics',
      description: 'Topic sentence, support, and concluding sentence',
      questions: [
        {
          type: 'multiple-choice',
          question: 'A topic sentence should:',
          options: ['List all details', 'State the main idea', 'Be a quotation', 'Be unrelated'],
          correct: 1,
          explanation: 'It introduces the paragraph\'s main point.',
        },
        {
          type: 'multiple-choice',
          question: 'Supporting sentences provide:',
          options: ['Random facts', 'Evidence and examples', 'New topics', 'Only definitions'],
          correct: 1,
          explanation: 'Support explains and develops the main idea.',
        },
        {
          type: 'fill-blank',
          question: 'A concluding sentence often __ the main idea.',
          answer: ['summarizes', 'restates'],
          explanation: 'It wraps up the paragraph\'s point.',
        },
      ],
    },
    {
      id: 2,
      title: 'Cohesion & Coherence',
      description: 'Use linking words and logical order',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is a cohesive device for contrast?',
          options: ['Therefore', 'However', 'Firstly', 'In conclusion'],
          correct: 1,
          explanation: '"However" signals contrast between ideas.',
        },
        {
          type: 'multiple-choice',
          question: 'Coherence refers to:',
          options: ['Grammar accuracy', 'Logical flow and organization', 'Word count only', 'Font size'],
          correct: 1,
          explanation: 'Coherence is about clear, logical progression.',
        },
        {
          type: 'fill-blank',
          question: 'Use sequence words like "first" and "next" to improve ___.',
          answer: ['coherence', 'organization'],
          explanation: 'Sequencers help readers follow your ideas.',
        },
      ],
    },
    {
      id: 3,
      title: 'Writing Process',
      description: 'Plan → Draft → Revise → Edit',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Brainstorming belongs to which stage?',
          options: ['Editing', 'Drafting', 'Planning', 'Publishing'],
          correct: 2,
          explanation: 'Brainstorming generates ideas before drafting.',
        },
        {
          type: 'multiple-choice',
          question: 'Which activity fits revising?',
          options: ['Fix punctuation', 'Reorganize content for clarity', 'Choose font', 'Count words'],
          correct: 1,
          explanation: 'Revising improves content and structure; editing polishes language.',
        },
        {
          type: 'fill-blank',
          question: 'Editing focuses on ___ and mechanics.',
          answer: ['grammar', 'spelling', 'punctuation'],
          explanation: 'Editing addresses grammar and surface errors.',
        },
      ],
    },
    {
      id: 4,
      title: 'Formal vs Informal',
      description: 'Choose appropriate register and tone',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which phrase is more formal?',
          options: ['Kids', 'Children', 'Guys', 'Stuff'],
          correct: 1,
          explanation: '"Children" is more formal than "kids".',
        },
        {
          type: 'multiple-choice',
          question: 'In formal writing, you should avoid:',
          options: ['Contractions like "can\'t"', 'Clear structure', 'Objective tone', 'Evidence'],
          correct: 0,
          explanation: 'Avoid contractions in formal contexts.',
        },
        {
          type: 'fill-blank',
          question: 'Use an __ tone for academic writing.',
          answer: ['objective', 'impersonal'],
          explanation: 'An objective tone suits academic work.',
        },
      ],
    },
  ],
  'lesson-preparation': [
    {
      id: 1,
      title: 'SMART Objectives',
      description: 'Write clear, measurable lesson aims',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is a SMART objective?',
          options: [
            'Students will learn vocabulary.',
            'Students will be able to define 8 job words with 80% accuracy.',
            'Teach students some jobs.',
            'Students will know more words.'
          ],
          correct: 1,
          explanation: 'SMART = Specific, Measurable, Achievable, Relevant, Time-bound.',
        },
        {
          type: 'multiple-choice',
          question: 'A good objective focuses on:',
          options: ['Teacher actions', 'Learner outcomes', 'Room size', 'Materials only'],
          correct: 1,
          explanation: 'Objectives describe what learners will do or achieve.',
        },
        {
          type: 'fill-blank',
          question: 'Objectives should be __ and measurable.',
          answer: ['specific'],
          explanation: 'Specificity allows assessment of achievement.',
        },
      ],
    },
    {
      id: 2,
      title: 'PPP Staging',
      description: 'Presentation → Practice → Production',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is the correct PPP order?',
          options: ['Practice → Presentation → Production', 'Presentation → Practice → Production', 'Production → Practice → Presentation', 'Practice → Production → Presentation'],
          correct: 1,
          explanation: 'Present the target, practice in controlled tasks, then freer production.',
        },
        {
          type: 'multiple-choice',
          question: 'Controlled practice examples include:',
          options: ['Role-play', 'Substitution drills', 'Debate', 'Storytelling'],
          correct: 1,
          explanation: 'Drills focus on accuracy before freer tasks.',
        },
        {
          type: 'fill-blank',
          question: 'Production tasks are usually more ___.',
          answer: ['communicative', 'free'],
          explanation: 'They emphasize meaning over strict form control.',
        },
      ],
    },
    {
      id: 3,
      title: 'Lesson Plan Components',
      description: 'Aims, materials, procedure, timing, and assessment',
      questions: [
        {
          type: 'multiple-choice',
          question: 'Which is NOT a core component?',
          options: ['Aims', 'Materials', 'Seating chart only', 'Procedure and timing'],
          correct: 2,
          explanation: 'A seating chart may be helpful but is not a core component by itself.',
        },
        {
          type: 'multiple-choice',
          question: 'Clear procedures should include:',
          options: ['Vague steps', 'Exact timing and stages', 'Only topic title', 'No assessment'],
          correct: 1,
          explanation: 'Timing and staging keep lessons on track.',
        },
        {
          type: 'fill-blank',
          question: 'Include __ to check if objectives were met.',
          answer: ['assessment', 'evaluation'],
          explanation: 'Assessment aligns tasks with learning goals.',
        },
      ],
    },
    {
      id: 4,
      title: 'Warmers & Lead-ins',
      description: 'Activate schema and engage learners',
      questions: [
        {
          type: 'multiple-choice',
          question: 'A warmer is best placed:',
          options: ['At the end of class', 'At the start to engage learners', 'Never', 'Only if time remains'],
          correct: 1,
          explanation: 'Warmers boost energy and interest at the beginning.',
        },
        {
          type: 'multiple-choice',
          question: 'Lead-ins should connect to:',
          options: ['The lesson topic and learners\' experience', 'Homework only', 'Random games', 'Unrelated videos'],
          correct: 0,
          explanation: 'Lead-ins set context and build relevance.',
        },
        {
          type: 'fill-blank',
          question: 'A quick picture discussion can __ background knowledge.',
          answer: ['activate'],
          explanation: 'Schema activation supports comprehension and interest.',
        },
      ],
    },
    {
      id: 5,
      title: 'Timing & Transitions',
      description: 'Keep the lesson flowing smoothly',
      questions: [
        {
          type: 'multiple-choice',
          question: 'To manage time, you should:',
          options: ['Skip planning', 'Set time limits for tasks', 'Avoid transitions', 'Never monitor groups'],
          correct: 1,
          explanation: 'Time limits and monitoring help maintain pace.',
        },
        {
          type: 'multiple-choice',
          question: 'A good transition includes:',
          options: ['No instructions', 'Clear signals and next steps', 'Silence', 'Random changes'],
          correct: 1,
          explanation: 'Signals (e.g., “When I clap...”) and concise instructions aid flow.',
        },
        {
          type: 'fill-blank',
          question: 'Write short, numbered __ to guide procedures.',
          answer: ['instructions'],
          explanation: 'Concise instructions reduce confusion between stages.',
        },
      ],
    },
  ],
};
