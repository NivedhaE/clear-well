import type { ReactNode } from 'react'

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-[1160px] px-6 ${className}`}>{children}</div>
)

export const H2 = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <h2 className={`mb-[.45em] font-display text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] ${className}`}>{children}</h2>
)

export const btn = 'inline-block cursor-pointer rounded-full bg-coral px-[30px] py-[15px] font-semibold text-white no-underline transition hover:brightness-110'
