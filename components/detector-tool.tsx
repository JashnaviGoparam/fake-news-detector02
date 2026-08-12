'use client'

import { useState } from 'react'
import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Loader2,
  Sparkles,
  Eraser,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/components/language-provider'
import { analyze, type AnalysisResult } from '@/lib/detector'

const verdictConfig = {
  real: {
    icon: CheckCircle2,
    classes: 'border-success/40 bg-success/10 text-success',
    bar: 'bg-success',
    labelKey: 'verdictReal',
    noteKey: 'reliableNote',
  },
  fake: {
    icon: AlertTriangle,
    classes: 'border-destructive/40 bg-destructive/10 text-destructive',
    bar: 'bg-destructive',
    labelKey: 'verdictFake',
    noteKey: 'fakeNote',
  },
  uncertain: {
    icon: HelpCircle,
    classes: 'border-warning/50 bg-warning/10 text-warning-foreground',
    bar: 'bg-warning',
    labelKey: 'verdictUncertain',
    noteKey: 'uncertainNote',
  },
} as const

export function DetectorTool() {
  const { t, lang } = useLanguage()
  const [text, setText] = useState('')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const runAnalysis = () => {
    if (!text.trim()) {
      setError(t('emptyError'))
      setResult(null)
      return
    }
    setError('')
    setLoading(true)
    setResult(null)
    // brief delay so the analysis feels deliberate
    setTimeout(() => {
      setResult(analyze(text))
      setLoading(false)
    }, 650)
  }

  const clearAll = () => {
    setText('')
    setResult(null)
    setError('')
  }

  const loadSample = () => {
    setText(t('sampleText'))
    setResult(null)
    setError('')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* Input card */}
      <section className="lg:col-span-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-semibold">{t('detectorTitle')}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t('detectorSubtitle')}</p>

          <label htmlFor="news-input" className="mt-5 block text-sm font-medium">
            {t('inputLabel')}
          </label>
          <textarea
            id="news-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t('inputPlaceholder')}
            rows={9}
            className="mt-2 w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm leading-relaxed outline-none ring-ring/30 transition focus:border-ring focus:ring-4"
          />

          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {text.trim().length} {t('charCount')}
            </span>
            <button
              type="button"
              onClick={loadSample}
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {t('sample')}
            </button>
          </div>

          {error && (
            <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={runAnalysis} disabled={loading} className="min-w-36">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  {t('analyzing')}
                </>
              ) : (
                t('analyze')
              )}
            </Button>
            <Button variant="outline" onClick={clearAll} disabled={loading}>
              <Eraser className="h-4 w-4" aria-hidden />
              {t('clear')}
            </Button>
          </div>
        </div>
      </section>

      {/* Result card */}
      <section className="lg:col-span-2" aria-live="polite">
        <div className="flex h-full min-h-72 flex-col rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
          {!result && !loading && (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <HelpCircle className="h-6 w-6" aria-hidden />
              </div>
              <p className="mt-3 max-w-52 text-sm text-muted-foreground">
                {t('detectorSubtitle')}
              </p>
            </div>
          )}

          {loading && (
            <div className="flex flex-1 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden />
            </div>
          )}

          {result && !loading && <ResultView result={result} />}
        </div>
      </section>
    </div>
  )
}

function ResultView({ result }: { result: AnalysisResult }) {
  const { t } = useLanguage()
  const config = verdictConfig[result.verdict]
  const Icon = config.icon

  return (
    <div className="flex flex-1 flex-col">
      <div className={cn('flex items-center gap-3 rounded-xl border p-3', config.classes)}>
        <Icon className="h-6 w-6 shrink-0" aria-hidden />
        <div>
          <p className="text-xs font-medium uppercase tracking-wide opacity-80">
            {t('resultVerdict')}
          </p>
          <p className="text-base font-bold leading-tight">{t(config.labelKey)}</p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{t('confidence')}</span>
          <span className="font-semibold">{result.confidence}%</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={cn('h-full rounded-full transition-all', config.bar)}
            style={{ width: `${result.confidence}%` }}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-xs">
        <span className="text-muted-foreground">{t('detectedLang')}</span>
        <span className="font-semibold">
          {result.detectedLang === 'te' ? 'తెలుగు' : 'English'}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium">{t('signals')}</p>
        {result.signals.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">{t('noSignals')}</p>
        ) : (
          <ul className="mt-2 space-y-1.5">
            {result.signals.map((s) => (
              <li key={s.id} className="flex items-start gap-2 text-sm">
                <span
                  className={cn(
                    'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                    s.positive
                      ? 'bg-success/15 text-success'
                      : 'bg-destructive/15 text-destructive',
                  )}
                  aria-hidden
                >
                  {s.positive ? '+' : '!'}
                </span>
                <span className="text-foreground/90">{t(s.labelKey)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-auto pt-4 text-xs leading-relaxed text-muted-foreground">
        {t(config.noteKey)}
      </p>
    </div>
  )
}
