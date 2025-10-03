// Additional challenge questions to refine Intermediate/Advanced levels
// Keyed by topic ID and level. These augment the base lesson bank.

export const challengeBank = {
  'parts-of-speech': {
    intermediate: [
      {
        type: 'multiple-choice',
        question: 'Choose the sentence with correct pronoun-antecedent agreement:',
        options: [
          'Each of the players brought their jersey.',
          'Each of the players brought his or her jersey.',
          'Each of the players brought they jersey.',
          'Each of the players brought them jersey.'
        ],
        correct: 1,
        explanation: 'Singular "each" takes a singular pronoun: his or her.'
      },
    ],
    advanced: [
      {
        type: 'multiple-choice',
        question: 'Identify the gerund phrase:',
        options: [
          'To run every morning is healthy.',
          'Running every morning is healthy.',
          'He will run every morning.',
          'He ran every morning.'
        ],
        correct: 1,
        explanation: '"Running every morning" is a gerund phrase functioning as a noun.'
      },
    ],
  },
  punctuation: {
    intermediate: [
      {
        type: 'multiple-choice',
        question: 'Choose the correctly punctuated compound sentence:',
        options: [
          'She studied but, she was tired.',
          'She studied, but she was tired.',
          'She studied but she, was tired.',
          'She studied; but she was tired.'
        ],
        correct: 1,
        explanation: 'Use a comma before coordinating conjunctions joining two independent clauses.'
      },
    ],
    advanced: [
      {
        type: 'multiple-choice',
        question: 'Choose the correctly punctuated nonrestrictive clause:',
        options: [
          'The car which is red is new.',
          'The car, which is red, is new.',
          'The car, which is red is new.',
          'The car which, is red, is new.'
        ],
        correct: 1,
        explanation: 'Nonrestrictive clauses are set off with commas on both sides.'
      },
    ],
  },
  vocabulary: {
    intermediate: [
      {
        type: 'multiple-choice',
        question: 'Pick the best collocation:',
        options: ['make homework', 'do homework', 'create homework', 'build homework'],
        correct: 1,
        explanation: 'We say "do homework".'
      },
    ],
    advanced: [
      {
        type: 'fill-blank',
        question: 'Fill in: "The evidence was ___; no doubt remained."',
        answer: ['unequivocal', 'indisputable', 'conclusive'],
        explanation: 'Advanced vocabulary for certainty fits best.'
      },
    ],
  },
  sentences: {
    intermediate: [
      {
        type: 'multiple-choice',
        question: 'Identify the complex sentence:',
        options: [
          'I cooked and I cleaned.',
          'Although I was tired, I cooked.',
          'I cooked; I cleaned.',
          'I cooked, I cleaned.'
        ],
        correct: 1,
        explanation: 'A complex sentence includes a dependent clause (e.g., although...).'
      },
    ],
    advanced: [
      {
        type: 'multiple-choice',
        question: 'Choose the sentence with parallel structure:',
        options: [
          'She likes dancing, to sing, and reading.',
          'She likes dancing, singing, and reading.',
          'She likes to dance, singing, and read.',
          'She likes dance, singing, and to read.'
        ],
        correct: 1,
        explanation: 'All items share the same grammatical form: dancing, singing, reading.'
      },
    ],
  },
  tenses: {
    intermediate: [
      {
        type: 'multiple-choice',
        question: 'Choose the correct past perfect form:',
        options: [
          'By the time he arrived, we ate.',
          'By the time he arrived, we had eaten.',
          'By the time he arrived, we have eaten.',
          'By the time he arrived, we were eaten.'
        ],
        correct: 1,
        explanation: 'Past perfect expresses an action completed before another past action.'
      },
    ],
    advanced: [
      {
        type: 'multiple-choice',
        question: 'Choose the correct conditional sequence:',
        options: [
          'If I would have known, I would go.',
          'If I knew, I would have gone.',
          'If I had known, I would have gone.',
          'If I will know, I would go.'
        ],
        correct: 2,
        explanation: 'Third conditional: If + past perfect, would have + past participle.'
      },
    ],
  },
};
