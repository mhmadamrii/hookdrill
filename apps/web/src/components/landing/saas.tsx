import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleCheck,
  Flame,
  Lock,
  Minus,
  X,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { TestStrip, type CellState } from '@/components/test-strip'
import { cn } from '@/lib/utils'

const container = 'mx-auto max-w-[1440px] px-4 md:px-6'
const h2 =
  'text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl lg:text-5xl'
const lead =
  'mt-4 max-w-[58ch] text-base leading-relaxed text-pretty text-muted-foreground md:text-lg'

/* ------------------------------------------------------------------ */
/* Stack strip: the tooling a visitor already knows, in place of logos. */

const stack = [
  'React 19',
  'TypeScript',
  'Testing Library',
  'user-event',
  'Sandpack',
]

// A joke, on purpose: it owns up to it in the footnote. Marks are the Simple
// Icons paths (CC0); the brands' trademarks remain theirs.
const brands: Array<{ name: string; path: string; wordmark?: boolean }> = [
  {
    name: 'Microsoft',
    path: 'M0 0v11.408h11.408V0zm12.594 0v11.408H24V0zM0 12.594V24h11.408V12.594zm12.594 0V24H24V12.594z',
  },
  {
    name: 'Apple',
    path: 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
  },
  {
    name: 'Meta',
    path: 'M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z',
  },
  {
    name: 'Google',
    wordmark: true,
    path: 'M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z M225 3v65h-9.5V3h9.5z M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z',
  },
  {
    name: 'Netflix',
    path: 'M5.398 0v.006c3.028 8.556 5.37 15.175 8.348 23.596 2.344.058 4.85.398 4.854.398-2.8-7.924-5.923-16.747-8.487-24zm8.489 0v9.63L18.6 22.951c-.043-7.86-.004-15.913.002-22.95zM5.398 1.05V24c1.873-.225 2.81-.312 4.715-.398v-9.22z',
  },
]

export function StackStrip() {
  return (
    <div
      aria-label="Trusted by"
      role="group"
      className={cn(container, 'pb-20 md:pb-24')}
    >
      <p className="text-center text-base font-medium text-muted-foreground md:text-lg">
        Trusted by developers who have walked past the offices of
      </p>
      <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 xl:flex-nowrap xl:gap-x-16">
        {brands.map((b) => (
          <li
            key={b.name}
            className="flex items-center gap-3 text-foreground/50 select-none md:gap-3.5"
          >
            {b.wordmark ? (
              <svg
                role="img"
                aria-label={b.name}
                viewBox="0 0 272 92"
                className="h-12 w-auto fill-current md:h-[4.5rem]"
              >
                <path d={b.path} />
              </svg>
            ) : (
              <>
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="size-8 fill-current md:size-10"
                >
                  <path d={b.path} />
                </svg>
                <span className="text-2xl font-semibold tracking-[-0.03em] md:text-[2.5rem] md:leading-none">
                  {b.name}
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center text-sm text-muted-foreground">
        Not actual customers. Yet. What it really runs on: {stack.join(' · ')}.
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Feature rows: alternate text and artefact, each artefact is the real UI. */

function FeatureRow({
  title,
  body,
  points,
  visual,
  flip,
}: {
  title: string
  body: string
  points: string[]
  visual: ReactNode
  flip?: boolean
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div className={cn(flip && 'lg:order-2')}>
        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-balance md:text-3xl">
          {title}
        </h3>
        <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-pretty text-muted-foreground">
          {body}
        </p>
        <ul className="mt-6 space-y-2.5 text-[15px]">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-accepted" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={cn('min-w-0', flip && 'lg:order-1')}>{visual}</div>
    </div>
  )
}

const behaviour: Array<[string, CellState]> = [
  ['adds a todo with the Add button and with Enter', 'pass'],
  ['ignores empty and whitespace-only input', 'pass'],
  ['toggles a todo done and undone', 'pass'],
  ['edits a todo and saves the new text', 'pass'],
  ['keeps the other todos when one is deleted', 'fail'],
  ['keeps focus on the input after adding', 'idle'],
]

function TestsPanel() {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <div className="flex items-center justify-between gap-3 border-b bg-surface-2/60 px-4 py-2.5 text-sm">
        <span className="font-medium">Test result</span>
        <TestStrip cells={behaviour.map(([, s]) => s)} />
      </div>
      <p className="px-4 pt-4 text-lg font-semibold text-wrong">Wrong answer</p>
      <p className="px-4 pt-0.5 text-sm text-muted-foreground tabular-nums">
        4 / 6 passed
      </p>
      <ul className="mt-3 space-y-2 px-4 pb-4 text-sm">
        {behaviour.map(([name, state]) => (
          <li key={name} className="flex items-start gap-2.5">
            {state === 'pass' ? (
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-accepted" />
            ) : state === 'fail' ? (
              <X className="mt-0.5 size-4 shrink-0 text-wrong" />
            ) : (
              <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            )}
            <span
              className={cn(
                state === 'idle' && 'text-muted-foreground',
                state === 'fail' && 'font-medium',
              )}
            >
              {name}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2 border-t px-4 py-3 text-xs text-muted-foreground">
        <Lock className="size-3.5" />
        Test names are shown. Test code never is.
      </div>
    </div>
  )
}

const hints = [
  {
    n: 1,
    text: 'Keep the todos in one array of { id, text, done }.',
    open: true,
  },
  { n: 2, text: 'Toggle by id, not by index.', open: true },
  { n: 3, open: false },
  { n: 4, open: false },
]

function HintsPanel() {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <div className="flex items-center justify-between border-b bg-surface-2/60 px-4 py-2.5 text-sm">
        <span className="font-medium">Hints</span>
        <span className="text-xs text-muted-foreground tabular-nums">
          2 of 4 revealed
        </span>
      </div>
      <ol className="divide-y">
        {hints.map((h) => (
          <li key={h.n} className="flex gap-3 px-4 py-3.5 text-sm">
            <span
              className={cn(
                'grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums',
                h.open
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground',
              )}
            >
              {h.n}
            </span>
            {h.open ? (
              <p className="pt-0.5 leading-relaxed">{h.text}</p>
            ) : (
              <p className="flex items-center gap-2 pt-0.5 text-muted-foreground">
                <Lock className="size-3.5" />
                Reveal hint {h.n}
              </p>
            )}
          </li>
        ))}
      </ol>
      <p className="border-t px-4 py-3 text-xs text-muted-foreground">
        Every hint you open lowers the points for a first solve.
      </p>
    </div>
  )
}

const week = [3, 0, 1, 2, 0, 4, 1, 0, 2, 2, 1, 0, 3, 5]
const heat = ['bg-heat-0', 'bg-heat-1', 'bg-heat-2', 'bg-heat-3', 'bg-heat-4']
const heatLevel = (n: number) =>
  n <= 0 ? 0 : n <= 1 ? 1 : n <= 3 ? 2 : n <= 4 ? 3 : 4

function ProgressPanel() {
  const cells = Array.from(
    { length: 12 * 7 },
    (_, i) => week[(i * 5 + (i % 3)) % week.length],
  )
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <div className="flex items-center justify-between border-b bg-surface-2/60 px-4 py-2.5 text-sm">
        <span className="font-medium">Your practice</span>
        <Badge variant="outline" className="font-normal text-muted-foreground">
          Sample data
        </Badge>
      </div>
      <div className="grid gap-5 p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div aria-hidden className="grid grid-flow-col grid-rows-7 gap-[3px]">
          {cells.map((n, i) => (
            <i
              key={i}
              className={cn(
                'block aspect-square rounded-[3px]',
                heat[heatLevel(n)],
              )}
            />
          ))}
        </div>
        <dl className="grid content-start gap-3 text-sm sm:min-w-32">
          <div>
            <dt className="text-xs text-muted-foreground">Check-in streak</dt>
            <dd className="mt-0.5 flex items-center gap-1.5 font-semibold tabular-nums">
              <Flame className="size-4 text-medium" />9 days
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Solved</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">
              <span className="text-easy">6</span> ·{' '}
              <span className="text-medium">3</span> ·{' '}
              <span className="text-hard">1</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  )
}

export function Features() {
  return (
    <section
      aria-labelledby="features-heading"
      className={cn(container, 'py-20 md:py-28')}
    >
      <div className="max-w-2xl">
        <h2 id="features-heading" className={h2}>
          Built for the part where you actually code
        </h2>
        <p className={lead}>
          Everything in the workspace exists to keep you writing. Nothing in it
          writes for you.
        </p>
      </div>
      <div className="mt-16 space-y-24 md:space-y-32">
        <FeatureRow
          title="Tests that judge behaviour, not markup"
          body="Each problem ships a hidden Testing Library and user-event suite. It clicks, types and tabs through your component the way a user would, so any honest implementation passes."
          points={[
            'Every test by name, one cell per test on the strip',
            'A published data-testid contract, so your markup stays yours',
            'Public tests run instantly in your browser; Submit grades on the server',
          ]}
          visual={<TestsPanel />}
        />
        <FeatureRow
          flip
          title="Hints that cost something"
          body="Stuck is part of the drill. Hints open one at a time, from a nudge to a near-answer, and each one you take lowers the points for that solve."
          points={[
            'Graduated from a direction to a concrete step',
            'Never a full solution, never auto-complete',
            'Open the next one only when you ask',
          ]}
          visual={<HintsPanel />}
        />
        <FeatureRow
          title="Progress you can read at a glance"
          body="Solves, a daily check-in streak and a year of activity on one page. Rankings reward breadth of first solves, so grinding one problem twice does not move you."
          points={[
            'Daily problem, with a streak that counts UTC days',
            'All-time and weekly leaderboards',
            'Drafts saved as you type, resume on any device',
          ]}
          visual={<ProgressPanel />}
        />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Audience: two jobs, one product. Plain columns, no cards. */

const audiences = [
  {
    title: 'Keeping your hands sharp',
    body: 'You ship with agents all day. A twenty-minute drill keeps hooks, state and DOM behaviour from rusting, and keeps your eye good enough to review what an agent hands you.',
    list: [
      'Short sessions, one component at a time',
      'No suggestions, so the recall is real',
      'Calm by default: no noise, no timers unless you want one',
    ],
  },
  {
    title: 'Preparing for the interview',
    body: 'Front-end rounds ask you to build something live. Practise the exact shape: a spec, an empty file, a clock and a reviewer who only cares whether it works.',
    list: [
      'Problems graded easy, medium and hard',
      'Rating, weekly board and streak to keep you honest',
      'Daily problem when you do not know where to start',
    ],
  },
]

export function Audience() {
  return (
    <section aria-labelledby="audience-heading" className="border-y bg-card/40">
      <div className={cn(container, 'py-20 md:py-28')}>
        <h2 id="audience-heading" className={cn(h2, 'max-w-3xl')}>
          One drill, two reasons to do it
        </h2>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x">
          {audiences.map((a, i) => (
            <div
              key={a.title}
              className={cn(i === 0 ? 'md:pr-14' : 'md:pl-14')}
            >
              <h3 className="text-xl font-semibold tracking-tight">
                {a.title}
              </h3>
              <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-pretty text-muted-foreground">
                {a.body}
              </p>
              <ul className="mt-6 space-y-2.5 text-[15px]">
                {a.list.map((l) => (
                  <li key={l} className="flex gap-2.5">
                    <ArrowRight className="mt-1 size-4 shrink-0 text-brand" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Scoring: the real rules, stated plainly. */

const scoring = [
  { level: 'Easy', points: 10, cls: 'text-easy' },
  { level: 'Medium', points: 20, cls: 'text-medium' },
  { level: 'Hard', points: 40, cls: 'text-hard' },
]

export function Scoring() {
  return (
    <section
      aria-labelledby="scoring-heading"
      className={cn(container, 'py-20 md:py-28')}
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h2 id="scoring-heading" className={h2}>
            Points for solving, not for spamming
          </h2>
          <p className={lead}>
            Only the first accepted solve of a problem scores. Resubmitting
            earns nothing, so the board shows who has solved the most, not who
            clicked the most.
          </p>
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link to="/leaderboard">
                See the leaderboard <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="min-w-0 overflow-hidden rounded-lg border bg-card">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] border-b bg-surface-2/60 px-5 py-2.5 text-[13px] font-medium text-muted-foreground">
            <span>First accepted solve</span>
            <span>Points</span>
          </div>
          <ul>
            {scoring.map((s) => (
              <li
                key={s.level}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center border-b px-5 py-4"
              >
                <span className={cn('font-medium', s.cls)}>{s.level}</span>
                <span className="text-lg font-semibold tabular-nums">
                  {s.points}
                </span>
              </li>
            ))}
            <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center px-5 py-4 text-sm text-muted-foreground">
              <span>Each hint you reveal</span>
              <span className="font-medium text-foreground">
                Lowers the score
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* FAQ: native details, keyboard and screen-reader friendly by default. */

const faqs = [
  {
    q: 'Do I need to install anything?',
    a: 'No. The editor, live preview and test runner all run in your browser. Open a problem and start typing.',
  },
  {
    q: 'Is there AI completion in the editor?',
    a: 'No, on purpose. Completion, suggested fixes and anything that writes the component for you are left out. Hints are written by people and revealed one at a time.',
  },
  {
    q: 'Can I see the tests?',
    a: 'You see every test by name and its verdict, plus the data-testid contract the tests rely on. The test code stays hidden so you build to the behaviour, not to the assertions.',
  },
  {
    q: 'How is a submission graded?',
    a: 'Run executes the public tests in your browser for instant feedback. Submit sends your code to the server, which grades it and updates your solves, rating and streak.',
  },
  {
    q: 'Is my code saved?',
    a: 'Drafts save as you type. Sign in with GitHub and your drafts and progress follow you between devices.',
  },
  {
    q: 'What is open today?',
    a: 'The React track, with new problems landing over time. The catalogue shows what is open and what is coming soon.',
  },
  {
    q: 'Can I add a problem?',
    a: 'Problems are data: a folder with a description, hints, starter code, a solution and tests. Contributors add them by pull request without touching the app code.',
  },
]

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="border-t bg-card/40">
      <div
        className={cn(
          container,
          'grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20',
        )}
      >
        <div>
          <h2 id="faq-heading" className={h2}>
            Questions, answered
          </h2>
          <p className={lead}>The short version of how HookDrill works.</p>
        </div>
        <div className="divide-y border-y">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 text-base font-medium outline-none marker:hidden focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="max-w-[62ch] pb-5 text-[15px] leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
