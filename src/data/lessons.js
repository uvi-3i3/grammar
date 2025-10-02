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
};
