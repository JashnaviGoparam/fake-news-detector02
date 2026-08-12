'use client'

import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

export function SiteFooter() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-4 w-4" aria-hidden />
              </span>
              <span className="text-base font-bold">{t('brand')}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t('footerTagline')}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Footer">
            <Link href="/" className="text-muted-foreground hover:text-foreground">
              {t('navDetector')}
            </Link>
            <Link href="/model" className="text-muted-foreground hover:text-foreground">
              {t('navModel')}
            </Link>
            <Link href="/about" className="text-muted-foreground hover:text-foreground">
              {t('navAbout')}
            </Link>
            <Link href="/documentation" className="text-muted-foreground hover:text-foreground">
              {t('navDocs')}
            </Link>
          </nav>
        </div>

        <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted-foreground">
          {t('footerDisclaimer')}
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {t('brand')}. {t('footerRights')}
        </p>
      </div>
    </footer>
  )
}
