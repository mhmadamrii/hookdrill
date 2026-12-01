import { Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { DifficultyText } from '@/components/difficulty'
import { StatusIcon } from '@/components/status-icon'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { playableProblems } from '@/lib/problems'
import type { ProblemStatus } from '@/lib/progress'
import { tierFor } from '@/lib/sample-data'
import { useTRPC } from '@/lib/trpc'
import { cn } from '@/lib/utils'
import { Panel } from './panel'

const linkClass =
  'rounded-sm text-xs font-medium text-brand hover:underline underline-offset-4 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none'

/** One playable problem per day, rotating through the real catalogue. */
export function TodaysProblem({
  status,
}: {
  status: (slug: string) => ProblemStatus
}) {
  const now = new Date()
  const dayIndex = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000,
  )
  const p = playableProblems[dayIndex % playableProblems.length]
  if (!p) return null
  const st = status(p.slug)
  return (
    <Panel
      title="Today's problem"
      action={
        <time className="text-xs text-muted-foreground tabular-nums">
          {now.toLocaleDateString('en', { month: 'short', day: 'numeric' })}
        </time>
      }
    >
      <div className="flex items-start gap-2.5">
        <StatusIcon status={st} className="mt-0.5 shrink-0" />
        <div className="min-w-0">
          <p className="truncate font-medium">
            <span className="text-muted-foreground tabular-nums">
              {p.number}.{' '}
            </span>
            {p.title}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            <DifficultyText level={p.difficulty} className="mr-2" />
            {p.tags.join(' · ')}
          </p>
        </div>
      </div>
      <Button
        asChild
        variant={st === 'solved' ? 'outline' : 'default'}
        size="sm"
        className="mt-3 w-full"
      >
        <Link to="/problems/$slug" params={{ slug: p.slug }}>
          {st === 'solved'
            ? 'Solve it again'
            : st === 'attempted'
              ? 'Resume'
              : 'Solve today’s problem'}
        </Link>
      </Button>
    </Panel>
  )
}

export function TopThisWeek() {
  const trpc = useTRPC()
  const query = useQuery({
    ...trpc.leaderboard.rating.queryOptions(),
    staleTime: 60_000,
  })
  const rows = (query.data ?? []).slice(0, 5)
  return (
    <Panel
      title="Top rated"
      action={
        <Link to="/leaderboard" className={linkClass}>
          Leaderboard
        </Link>
      }
    >
      {query.isPending ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-7 w-full" />
          ))}
        </div>
      ) : query.isError ? (
        <p className="text-sm text-muted-foreground">
          Couldn’t load the ranking.{' '}
          <button
            type="button"
            onClick={() => void query.refetch()}
            className="font-medium text-brand hover:underline"
          >
            Try again
          </button>
        </p>
      ) : rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No one is rated yet. Solve a problem to take the first spot.
        </p>
      ) : (
        <ol className="flex flex-col">
          {rows.map((r) => (
            <li
              key={r.rank}
              aria-current={r.isMe ? 'true' : undefined}
              className="-mx-2 flex items-center gap-3 rounded-md px-2 py-1.5 text-sm"
            >
              <span className="w-4 text-right text-xs font-medium text-muted-foreground tabular-nums">
                {r.rank}
              </span>
              <span
                className={cn(
                  'truncate font-medium',
                  tierFor(r.rating).className,
                )}
              >
                {r.name}
              </span>
              {r.isMe && (
                <span className="rounded-full bg-primary/15 px-2 py-0.5 text-2xs font-medium text-brand">
                  You
                </span>
              )}
              <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                {r.rating}
              </span>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  )
}
