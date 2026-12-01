import { Link } from '@tanstack/react-router'
import { ArrowRight, Check, FileCode2, Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const container = 'mx-auto max-w-[1440px] px-4 md:px-6'

/* ------------------------------------------------------------------ */

const inEditor = [
  'React and TypeScript with syntax colouring',
  'A live preview that re-renders as you type',
  'Every test by name, with a verdict per test',
  'Hints, revealed one at a time when you ask',
]
const leftOut = [
  'AI completion and suggested fixes',
  'The test source',
  'Anything that writes the component for you',
]

export function WhyByHand() {
  return (
    <section
      aria-labelledby="why-heading"
      className={cn(container, 'py-20 md:py-28')}
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <h2
            id="why-heading"
            className="text-4xl font-semibold tracking-[-0.03em] text-balance md:text-5xl"
          >
            AI writes code all day. Your hands still have to know how.
          </h2>
          <div className="mt-6 max-w-[62ch] space-y-4 text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
            <p>
              The job is moving from typing code to deciding what to build,
              directing agents and verifying what they ship. That only works if
              you can read code well enough to catch what’s wrong, and that
              skill fades quietly when you stop using it.
            </p>
            <p>
              HookDrill keeps your hands sharp: a spec, an empty{' '}
              <span className="font-mono text-[0.9em] text-foreground">
                App.tsx
              </span>
              , and tests that only care whether it works.
            </p>
          </div>
        </div>

        <div className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:pt-3">
          <div>
            <h3 className="text-sm font-semibold">In the editor</h3>
            <ul className="mt-3 space-y-2.5 text-[15px]">
              {inEditor.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-accepted" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Left out on purpose</h3>
            <ul className="mt-3 space-y-2.5 text-[15px] text-muted-foreground">
              {leftOut.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Minus className="mt-0.5 size-4 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export function FinalCta({ signedIn }: { signedIn: boolean }) {
  return (
    <section className={cn(container, 'py-20 md:py-24')}>
      <div className="relative overflow-hidden rounded-xl bg-primary px-6 py-12 text-primary-foreground md:px-12 md:py-16">
        {/* Decorative: the empty file the headline talks about, cropped by the card edge. */}
        <FileCode2
          aria-hidden
          strokeWidth={1.25}
          className="pointer-events-none absolute -bottom-16 left-[50%] size-72 -rotate-12 text-primary-foreground/15 max-md:-right-16 max-md:left-auto max-md:size-56"
        />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
              An empty App.tsx is waiting.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              Start with Todo List: one component, six tests, nothing to lean on
              but what you know.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 focus-visible:ring-primary-foreground/60"
            >
              <Link to={signedIn ? '/dashboard' : '/problems'}>
                {signedIn ? 'Go to dashboard' : 'Start practicing'}{' '}
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-primary-foreground ring-1 ring-primary-foreground/30 hover:bg-primary-foreground/10 hover:text-primary-foreground dark:hover:bg-primary-foreground/10"
            >
              <Link to="/problems/$slug" params={{ slug: 'todo-list' }}>
                Open Todo List
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
