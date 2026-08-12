'use client'

import { CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SIGNAL_WEIGHTS, type SignalId } from '@/lib/detector'
import type { DictKey } from '@/lib/i18n'

const signalIds = Object.keys(SIGNAL_WEIGHTS) as SignalId[]

export default function DocumentationPage() {
  const { t } = useLanguage()

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('docsTitle')}</h1>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          {t('docsIntro')}
        </p>
      </header>

      <div className="mt-12 space-y-10">
        <DocSection title={t('docGettingStarted')}>
          <p>{t('docGettingStartedBody')}</p>
        </DocSection>

        <DocSection title={t('docLanguages')}>
          <p>{t('docLanguagesBody')}</p>
        </DocSection>

        <DocSection title={t('docSignalsTitle')}>
          <p>{t('docSignalsBody')}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {signalIds.map((id) => (
              <li
                key={id}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
              >
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    SIGNAL_WEIGHTS[id] > 0 ? 'bg-destructive' : 'bg-success'
                  }`}
                  aria-hidden
                />
                {t(id as DictKey)}
              </li>
            ))}
          </ul>
        </DocSection>

        <DocSection title={t('docVerdictsTitle')}>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
              <span>{t('docVerdictReal')}</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden />
              <span>{t('docVerdictFake')}</span>
            </li>
            <li className="flex items-start gap-2">
              <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning-foreground" aria-hidden />
              <span>{t('docVerdictUncertain')}</span>
            </li>
          </ul>
        </DocSection>

        <DocSection title={t('docLimitsTitle')}>
          <p>{t('docLimitsBody')}</p>
        </DocSection>

        <DocSection title={t('docFaqTitle')}>
          <div className="space-y-4">
            <div>
              <p className="font-medium text-foreground">{t('faq1Q')}</p>
              <p className="mt-1">{t('faq1A')}</p>
            </div>
            <div>
              <p className="font-medium text-foreground">{t('faq2Q')}</p>
              <p className="mt-1">{t('faq2A')}</p>
            </div>
          </div>
        </DocSection>
      </div>
    </div>
  )
}

function DocSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-3 text-sm leading-relaxed text-muted-foreground [&_p]:leading-relaxed">
        {children}
      </div>
    </section>
  )
}
