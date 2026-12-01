import { useNavigate, useRouterState, useSearch } from '@tanstack/react-router'
import type { Difficulty } from '@hookdrill/challenges'
import { X } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { topics } from '@/lib/problems'
import { cn } from '@/lib/utils'
import {
  activeFilterCount,
  type ProblemsSearch,
  type StatusFilter,
} from './search'

const focusRing =
  'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'

const diffOptions: Array<[Difficulty, string, string]> = [
  ['easy', 'Easy', 'text-easy'],
  ['medium', 'Medium', 'text-medium'],
  ['hard', 'Hard', 'text-hard'],
]
const statusOptions: Array<[StatusFilter, string]> = [
  ['solved', 'Solved'],
  ['attempted', 'Attempted'],
  ['todo', 'To do'],
]
function toggle<T>(list: T[] | undefined, v: T): T[] | undefined {
  const next = list?.includes(v)
    ? list.filter((x) => x !== v)
    : [...(list ?? []), v]
  return next.length ? next : undefined
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="px-3 pb-1.5 text-xs font-medium text-muted-foreground">
      {children}
    </h2>
  )
}

/** Library filters for /problems, driven by the same URL search as the table. */
export function SidebarFilters() {
  const onProblems = useRouterState({
    select: (s) => s.location.pathname.replace(/\/$/, '') === '/problems',
  })
  const search = useSearch({ strict: false }) as ProblemsSearch
  const navigate = useNavigate()
  if (!onProblems) return null

  const update = (patch: Partial<ProblemsSearch>) =>
    navigate({
      to: '/problems',
      search: ((prev: ProblemsSearch) => ({ ...prev, ...patch })) as never,
      replace: true,
      resetScroll: false,
    })
  const filters = activeFilterCount(search) + (search.tag ? 1 : 0)

  return (
    <div className="flex flex-col gap-5">
      <div className="h-px bg-border" />

      <fieldset>
        <legend className="px-3 pb-1.5 text-xs font-medium text-muted-foreground">
          Difficulty
        </legend>
        <div className="flex flex-col gap-1 px-3">
          {diffOptions.map(([v, label, color]) => (
            <div key={v} className="flex h-8 items-center gap-2.5">
              <Checkbox
                id={`side-diff-${v}`}
                checked={!!search.diff?.includes(v)}
                onCheckedChange={() => update({ diff: toggle(search.diff, v) })}
              />
              <Label
                htmlFor={`side-diff-${v}`}
                className={cn('flex-1 font-medium', color)}
              >
                {label}
              </Label>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="px-3 pb-1.5 text-xs font-medium text-muted-foreground">
          Status
        </legend>
        <div className="flex flex-col gap-1 px-3">
          {statusOptions.map(([v, label]) => (
            <div key={v} className="flex h-8 items-center gap-2.5">
              <Checkbox
                id={`side-status-${v}`}
                checked={!!search.status?.includes(v)}
                onCheckedChange={() =>
                  update({ status: toggle(search.status, v) })
                }
              />
              <Label htmlFor={`side-status-${v}`} className="flex-1">
                {label}
              </Label>
            </div>
          ))}
        </div>
      </fieldset>

      <section aria-label="Topics">
        <Heading>Topics</Heading>
        <ul className="flex flex-wrap gap-1.5 px-2">
          {topics.map((t) => {
            const on = search.tag === t.name
            return (
              <li key={t.name}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => update({ tag: on ? undefined : t.name })}
                  className={cn(
                    'inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[13px] transition-colors',
                    focusRing,
                    on
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-accent',
                  )}
                >
                  {t.name}
                  <span
                    className={cn(
                      'text-xs tabular-nums',
                      on
                        ? 'text-primary-foreground/80'
                        : 'text-muted-foreground',
                    )}
                  >
                    {t.count}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      {filters > 0 && (
        <button
          type="button"
          onClick={() =>
            update({
              tag: undefined,
              diff: undefined,
              status: undefined,
              playable: undefined,
            })
          }
          className={cn(
            'flex h-8 items-center gap-2 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:text-foreground',
            focusRing,
          )}
        >
          <X className="size-4" /> Reset filters
        </button>
      )}
    </div>
  )
}
