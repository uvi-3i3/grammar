import { BookOpen, Quote, ListChecks, HelpCircle } from 'lucide-react';

function Section({ title, icon: Icon, children, color = 'text-primary-600' }) {
  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-3">
        <Icon className={`w-6 h-6 ${color}`} />
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      </div>
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export default function Guide() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="card bg-gradient-to-br from-primary-50 to-blue-50">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow">
            <BookOpen className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Grammar Guide</h2>
            <p className="text-gray-600">Concise explanations to support the lessons.</p>
          </div>
        </div>
      </div>

      <Section title="Parts of Speech" icon={ListChecks}>
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Nouns</b>: people, places, things, ideas (cat, London, freedom).</li>
          <li><b>Verbs</b>: actions or states (run, is, become).</li>
          <li><b>Adjectives</b>: describe nouns (red, beautiful, tall).</li>
          <li><b>Adverbs</b>: modify verbs/adjectives (quickly, very, well).</li>
          <li><b>Pronouns</b>: replace nouns (she, they, it).</li>
          <li><b>Prepositions</b>: show relationships (in, on, at, between).</li>
          <li><b>Conjunctions</b>: join words/clauses (and, but, because).</li>
          <li><b>Interjections</b>: express emotion (wow!, oh no!).</li>
        </ul>
      </Section>

      <Section title="Punctuation" icon={Quote} color="text-purple-600">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Period (.)</b>: end a statement.</li>
          <li><b>Question mark (?)</b>: end a direct question.</li>
          <li><b>Comma (,)</b>: separate items, clauses, or adjectives.</li>
          <li><b>Apostrophe (')</b>: show possession or missing letters in contractions.</li>
          <li><b>Semicolon (;)</b>: join related independent clauses.</li>
        </ul>
      </Section>

      <Section title="Sentences" icon={HelpCircle} color="text-orange-600">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Simple</b>: one subject + one verb (The dog barks.).</li>
          <li><b>Compound</b>: two independent clauses (I ran, and I jumped.).</li>
          <li><b>Complex</b>: one independent + one dependent clause (When it rains, we read.).</li>
          <li><b>Fragments</b>: incomplete thoughts; avoid them.</li>
        </ul>
      </Section>

      <Section title="Tenses" icon={BookOpen} color="text-green-600">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Simple Present</b>: habits/facts (She goes to school.)</li>
          <li><b>Present Continuous</b>: happening now (She is going.)</li>
          <li><b>Simple Past</b>: finished actions (She went.)</li>
          <li><b>Simple Future</b>: will + base verb (She will go.)</li>
          <li><b>Present Perfect</b>: have/has + past participle (She has gone.)</li>
        </ul>
      </Section>

      <Section title="Vocabulary" icon={ListChecks} color="text-pink-600">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Synonyms</b>: similar meanings (happy/joyful).</li>
          <li><b>Antonyms</b>: opposite meanings (hot/cold).</li>
          <li><b>Prefixes</b>: beginning parts (un-, re-, pre-).</li>
          <li><b>Suffixes</b>: ending parts (-ful, -less, -er).</li>
        </ul>
      </Section>
    </div>
  );
}
