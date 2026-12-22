import { type ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

export function PageShell({ children, className }: { children: ReactNode; className?: string }) {
  return <main className={cn('theme-plum min-h-screen', className)}>{children}</main>
}

export function Section({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn('scroll-mt-20 py-16 md:py-24', className)}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeader({ eyebrow, title, subtitle, centered, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 md:mb-14', centered && 'text-center', className)}>
      {eyebrow && <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-3">{eyebrow}</p>}
      <h2 className="font-display text-3xl md:text-4xl text-text-primary leading-tight">{title}</h2>
      {subtitle && (
        <p className={cn('text-text-secondary mt-3 text-base md:text-lg max-w-2xl leading-relaxed', centered && 'mx-auto')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
