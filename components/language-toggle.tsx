'use client'

import { Languages } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import type { Lang } from '@/lib/i18n'

export function LanguageToggle() {
  const { lang, setLang } = useLanguage()

  const options: { value: Lang; label: string }[] = [
    { value: 'en', label: 'EN' },
    { value: 'te', label: 'తె' },
  ]

  return (
    <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
      <Languages className="ml-1.5 h-4 w-4 text-muted-foreground" aria-hidden />
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => setLang(opt.value)}
          aria-pressed={lang === opt.value}
          className={cn(
            'min-w-8 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors',
            lang === opt.value
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
