import type { DictKey } from '@/lib/i18n'

export type SignalId =
  | 'sig_sensational'
  | 'sig_clickbait'
  | 'sig_allcaps'
  | 'sig_punctuation'
  | 'sig_urgency'
  | 'sig_unverified'
  | 'sig_conspiracy'
  | 'sig_measured'
  | 'sig_length'

export type Verdict = 'real' | 'fake' | 'uncertain'

export type AnalysisResult = {
  verdict: Verdict
  score: number // 0-100 likelihood of being fake
  confidence: number // 0-100
  detectedLang: 'en' | 'te'
  signals: { id: SignalId; labelKey: DictKey; positive: boolean }[]
}

// weight of each fake signal toward the fake score
export const SIGNAL_WEIGHTS: Record<SignalId, number> = {
  sig_sensational: 18,
  sig_clickbait: 16,
  sig_conspiracy: 16,
  sig_urgency: 14,
  sig_unverified: 12,
  sig_punctuation: 10,
  sig_allcaps: 8,
  sig_length: 6,
  sig_measured: -20,
}

const EN = {
  sensational: [
    'shocking', 'unbelievable', 'miracle', 'you won\'t believe', 'wont believe',
    'jaw-dropping', 'insane', 'terrifying', 'destroyed', 'slammed', 'explosive',
  ],
  clickbait: [
    'you won\'t believe', 'this one trick', 'what happens next', 'doctors hate',
    'the truth about', 'gone wrong', 'number will shock', 'find out',
  ],
  urgency: [
    'share before', 'act now', 'share immediately', 'delete this', 'before they delete',
    'forward this', 'spread the word', 'urgent', 'hurry',
  ],
  unverified: [
    'sources say', 'they say', 'people are saying', 'reportedly', 'rumor',
    'anonymous source', 'insider claims', 'it is said',
  ],
  conspiracy: [
    'they don\'t want you to know', 'hiding from you', 'cover up', 'cover-up',
    'the government is hiding', 'mainstream media won\'t', 'wake up', 'the elites',
  ],
  measured: [
    'according to', 'said in a statement', 'confirmed by', 'official', 'spokesperson',
    'data shows', 'study found', 'reuters', 'associated press', 'told reporters',
  ],
}

const TE = {
  sensational: ['షాకింగ్', 'నమ్మలేరు', 'అద్భుతం', 'దిగ్భ్రాంతికర', 'సంచలనం', 'భయంకర'],
  clickbait: ['ఈ ఒక్క', 'నిజం తెలిస్తే', 'ఏం జరిగిందో', 'చూసి ఆశ్చర్యపోతారు', 'రహస్యం'],
  urgency: ['వెంటనే షేర్', 'ఇప్పుడే', 'తొలగించే ముందు', 'ఫార్వర్డ్', 'అత్యవసర', 'త్వరగా'],
  unverified: ['వర్గాలు చెబుతున్నాయి', 'అంటున్నారు', 'పుకారు', 'తెలిసిన సమాచారం', 'అనామక'],
  conspiracy: ['దాచిపెడుతున్న', 'ప్రభుత్వం దాస్తోంది', 'మీకు తెలియకూడదని', 'కుట్ర', 'మేల్కొనండి'],
  measured: ['ప్రకారం', 'అధికారికంగా', 'ప్రకటనలో', 'ధృవీకరించారు', 'అధ్యయనం', 'గణాంకాలు'],
}

function countMatches(text: string, terms: string[]): number {
  const lower = text.toLowerCase()
  return terms.reduce((acc, term) => (lower.includes(term.toLowerCase()) ? acc + 1 : acc), 0)
}

export function detectLanguage(text: string): 'en' | 'te' {
  // Telugu Unicode block: \u0C00-\u0C7F
  const teluguChars = (text.match(/[\u0C00-\u0C7F]/g) || []).length
  const latinChars = (text.match(/[a-zA-Z]/g) || []).length
  return teluguChars > latinChars ? 'te' : 'en'
}

export function analyze(text: string): AnalysisResult {
  const trimmed = text.trim()
  const detectedLang = detectLanguage(trimmed)
  const lex = detectedLang === 'te' ? TE : EN

  const signals: AnalysisResult['signals'] = []
  let score = 0

  const add = (id: SignalId, positive: boolean, labelKey: DictKey) => {
    signals.push({ id, labelKey, positive })
    score += SIGNAL_WEIGHTS[id]
  }

  if (countMatches(trimmed, lex.sensational) > 0) add('sig_sensational', false, 'sig_sensational')
  if (countMatches(trimmed, lex.clickbait) > 0) add('sig_clickbait', false, 'sig_clickbait')
  if (countMatches(trimmed, lex.urgency) > 0) add('sig_urgency', false, 'sig_urgency')
  if (countMatches(trimmed, lex.unverified) > 0) add('sig_unverified', false, 'sig_unverified')
  if (countMatches(trimmed, lex.conspiracy) > 0) add('sig_conspiracy', false, 'sig_conspiracy')

  // excessive punctuation
  if (/([!?])\1{1,}/.test(trimmed) || (trimmed.match(/[!?]/g) || []).length >= 3) {
    add('sig_punctuation', false, 'sig_punctuation')
  }

  // excessive caps (english only, meaningful there)
  if (detectedLang === 'en') {
    const words = trimmed.split(/\s+/).filter((w) => w.length >= 3)
    const capsWords = words.filter((w) => w === w.toUpperCase() && /[A-Z]/.test(w))
    if (words.length > 0 && capsWords.length / words.length > 0.25) {
      add('sig_allcaps', false, 'sig_allcaps')
    }
  }

  // very short claim
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length
  if (wordCount > 0 && wordCount < 12) add('sig_length', false, 'sig_length')

  // measured reporting reduces score
  if (countMatches(trimmed, lex.measured) > 0) add('sig_measured', true, 'sig_measured')

  score = Math.max(0, Math.min(100, score))

  let verdict: Verdict
  if (score >= 45) verdict = 'fake'
  else if (score <= 20) verdict = 'real'
  else verdict = 'uncertain'

  // confidence: distance from the uncertain midpoint (~32)
  const confidence = Math.round(Math.min(98, 55 + Math.abs(score - 32) * 1.1))

  return { verdict, score, confidence, detectedLang, signals }
}
