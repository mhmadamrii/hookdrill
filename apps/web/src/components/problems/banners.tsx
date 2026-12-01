import { cn } from '@/lib/utils'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { useDailyProblem } from '@/lib/daily'

const card =
  'group relative isolate flex min-h-[160px] flex-col justify-between overflow-hidden rounded-xl p-5 text-white outline-none transition-[transform,filter] duration-300 ease-out hover:brightness-110 focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background'

function Cta({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-8 w-fit items-center gap-1.5 rounded-full bg-white/95 px-3 text-xs font-semibold text-[#14172b] transition-colors group-hover:bg-white">
      {children}
      <ArrowRight className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
    </span>
  )
}

/* Decorative fills are fixed hex values, deliberately the same in both themes. */

function DailyArt() {
  // A grid of test cells: the brand's signature, most of them passing.
  const pattern = [
    1, 1, 1, 0, 1, 1, 1, 1, 1, 0.4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0.4, 1, 1, 1,
  ]
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 150"
      className="absolute -right-6 bottom-0 -z-10 h-[78%] w-auto"
    >
      <circle cx="170" cy="20" r="80" fill="#ffffff" opacity="0.08" />
      <circle cx="170" cy="20" r="52" fill="#ffffff" opacity="0.07" />
      {pattern.map((v, i) => (
        <rect
          key={i}
          x={84 + (i % 6) * 18}
          y={70 + Math.floor(i / 6) * 18}
          width="13"
          height="13"
          rx="3"
          fill={v === 0 ? '#ff8aa3' : '#b8ffde'}
          opacity={v === 0 ? 0.85 : 0.22 + (v === 1 ? (i % 5) * 0.09 : 0)}
        />
      ))}
    </svg>
  )
}

export function Banners() {
  const { daily } = useDailyProblem()
  return (
    <div className="grid gap-3">
      {daily ? (
        <Link
          to="/problems/$slug"
          params={{ slug: daily.slug }}
          className={cn(card, 'bg-banner-daily')}
        >
          <DailyArt />
          <div>
            <h3 className="text-xl font-semibold tracking-tight">
              {daily.title}
            </h3>
            <p className="mt-1.5 flex max-w-[26ch] flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/80">
              <Chip>
                <Zap className="size-3" /> Daily problem
              </Chip>
              <span className="font-medium text-white capitalize">
                {daily.difficulty}
              </span>
            </p>
          </div>
          <Cta>Solve today's problem</Cta>
        </Link>
      ) : (
        <div aria-busy className={cn(card, 'bg-banner-daily')}>
          <DailyArt />
          <div>
            <span className="block h-7 w-44 rounded-md bg-white/20" />
            <span className="mt-2 block h-5 w-32 rounded-full bg-white/15" />
          </div>
          <span className="block h-8 w-40 rounded-full bg-white/20" />
        </div>
      )}
    </div>
  )
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-2xs font-medium text-white">
      {children}
    </span>
  )
}
