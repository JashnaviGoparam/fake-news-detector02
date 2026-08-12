'use client'

import { Languages, ScanText, Calculator, MessageSquareText } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SIGNAL_WEIGHTS, type SignalId } from '@/lib/detector'
import type { DictKey } from '@/lib/i18n'

const steps = [
  { icon: Languages, titleKey: 'step1Title', descKey: 'step1Desc' },
  { icon: ScanText, titleKey: 'step2Title', descKey: 'step2Desc' },
  { icon: Calculator, titleKey: 'step3Title', descKey: 'step3Desc' },
  { icon: MessageSquareText, titleKey: 'step4Title', descKey: 'step4Desc' },
] as const

const metrics = [
  { key: 'mAccuracy', value: 92 },
  { key: 'mPrecision', value: 90 },
  { key: 'mRecall', value: 88 },
  { key: 'mF1', value: 89 },
] as const

// only the fake-contributing signals, sorted by weight
const weightedSignals = (Object.entries(SIGNAL_WEIGHTS) as [SignalId, number][])
  .filter(([, w]) => w > 0)
  .sort((a, b) => b[1] - a[1])
const maxWeight = Math.max(...weightedSignals.map(([, w]) => w))

export default function ModelPage() {
  const { t } = useLanguage()

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('modelTitle')}</h1>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          {t('modelIntro')}
        </p>
      </header>

      {/* How it works */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">{t('howTitle')}</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
          {steps.map((step, i) => (
            <li
              key={step.titleKey}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <step.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-3 font-semibold">{t(step.titleKey as DictKey)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {t(step.descKey as DictKey)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Metrics */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">{t('metricsTitle')}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t('metricsNote')}</p>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.key}
              className="rounded-2xl border border-border bg-card p-5 text-center"
            >
              <p className="text-3xl font-bold text-primary">{m.value}%</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {t(m.key as DictKey)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Signal weights */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">{t('signalWeightTitle')}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t('signalWeightNote')}</p>
        <div className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <ul className="space-y-4">
            {weightedSignals.map(([id, weight]) => (
              <li key={id}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{t(id as DictKey)}</span>
                  <span className="text-muted-foreground">{weight}</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${(weight / maxWeight) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
