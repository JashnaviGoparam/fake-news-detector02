'use client'

import { Eye, Users, ShieldCheck, Target, Lightbulb } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import type { DictKey } from '@/lib/i18n'

const values = [
  { icon: Eye, titleKey: 'v1Title', descKey: 'v1Desc' },
  { icon: Users, titleKey: 'v2Title', descKey: 'v2Desc' },
  { icon: ShieldCheck, titleKey: 'v3Title', descKey: 'v3Desc' },
] as const

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('aboutTitle')}</h1>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          {t('aboutLead')}
        </p>
      </header>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Target className="h-5 w-5" aria-hidden />
          </span>
          <h2 className="mt-4 text-lg font-semibold">{t('missionTitle')}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t('missionDesc')}
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-card p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Lightbulb className="h-5 w-5" aria-hidden />
          </span>
          <h2 className="mt-4 text-lg font-semibold">{t('whyTitle')}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t('whyDesc')}</p>
        </section>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">{t('valuesTitle')}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {values.map((v) => (
            <div key={v.titleKey} className="rounded-2xl border border-border bg-card p-5">
              <v.icon className="h-5 w-5 text-primary" aria-hidden />
              <h3 className="mt-3 font-semibold">{t(v.titleKey as DictKey)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {t(v.descKey as DictKey)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-border bg-primary/5 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">{t('teamTitle')}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t('teamDesc')}
        </p>
      </section>
    </div>
  )
}
