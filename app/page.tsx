'use client'

import Link from 'next/link'
import { ArrowRight, ShieldCheck, Globe2, ListChecks, Eye } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import { DetectorTool } from '@/components/detector-tool'

export default function HomePage() {
  const { t } = useLanguage()

  const stats = [
    { icon: Globe2, label: t('stat1'), value: t('stat1v') },
    { icon: ListChecks, label: t('stat2'), value: t('stat2v') },
    { icon: Eye, label: t('stat3'), value: t('stat3v') },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, oklch(0.48 0.19 264 / 0.12), transparent 40%), radial-gradient(circle at 80% 0%, oklch(0.6 0.14 155 / 0.1), transparent 35%)',
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden />
            {t('heroBadge')}
          </div>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            {t('heroTitle')}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t('heroSubtitle')}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#detector" className={cn(buttonVariants({ size: 'lg' }), 'px-4')}>
              {t('heroCtaTry')}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/model"
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'px-4')}
            >
              {t('heroCtaLearn')}
            </Link>
          </div>

          <dl className="mt-12 grid gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
                <s.icon className="h-5 w-5 text-primary" aria-hidden />
                <dt className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="mt-1 text-base font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Detector */}
      <section id="detector" className="scroll-mt-20 bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <DetectorTool />
        </div>
      </section>
    </div>
  )
}
