import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Check } from 'lucide-react'
import { HowItWorks } from '@/components/landing/how-it-works'
import { ProblemPreview } from '@/components/landing/problem-preview'
import { WorkspaceMock } from '@/components/landing/workspace-mock'
import {
  Audience,
  Faq,
  Features,
  Scoring,
  StackStrip,
} from '@/components/landing/saas'
import { SiteFooter } from '@/components/site-footer'
import { Button } from '@/components/ui/button'
import { useSession } from '@/lib/auth-client'

import { FinalCta, WhyByHand } from '@/components/landing/sections'

export const Route = createFileRoute('/(main)/')({
  head: () => ({
    meta: [
      {
        title: 'HookDrill · Write real React by hand, verified by hidden tests',
      },
      {
        name: 'description',
        content:
          'A learning platform for the developers who will build software alongside AI agents. Drill real React components by hand, verified by hidden tests.',
      },
    ],
  }),
  component: Landing,
})

/** Keyframes used only by the landing mocks. */
const landingCss = `
@keyframes caret { 0%, 100% { opacity: 1 } 50% { opacity: 0 } }
@media (prefers-reduced-motion: reduce) { .landing [class*="animate-"] { animation: none !important } }
`

function Landing() {
  const { data: session } = useSession()
  const signedIn = !!session?.user
  return (
    <div className="landing overflow-x-clip">
      <style>{landingCss}</style>
      <Hero signedIn={signedIn} />
      <StackStrip />
      <WhyByHand />
      <HowItWorks />
      <Features />
      <ProblemPreview />
      <Audience />
      <Scoring />
      <Faq />
      <FinalCta signedIn={signedIn} />
      <SiteFooter />
    </div>
  )
}

function Hero({ signedIn }: { signedIn: boolean }) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      {/* dot grid as on /signin, faded toward the edges; follows the theme via the border token */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1.2px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_45%,black,transparent)]"
      />
      <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-4 pt-14 pb-20 md:px-6 md:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:pt-10 lg:pb-24">
        <div className="max-w-xl">
          <h1
            id="hero-heading"
            className="text-hero leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl"
          >
            Keep your hands on the code.
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
            AI agents write more of the code every month. Someone still has to
            know good code when they see it. Build real React components from a
            spec, by hand, and let hidden tests judge.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-11 px-6 text-[15px]">
              <Link to={signedIn ? '/dashboard' : '/problems'}>
                {signedIn ? 'Go to dashboard' : 'Start practicing'}
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 px-6 text-[15px]"
            >
              <Link to="/problems/$slug" params={{ slug: 'todo-list' }}>
                Try Todo List
              </Link>
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t pt-5 text-sm text-muted-foreground">
            {[
              'React and TypeScript',
              'Hidden tests',
              'No AI in the editor',
            ].map((s) => (
              <li key={s} className="flex items-center gap-2">
                <Check className="size-4 text-accepted" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative isolate min-w-0">
          <WorkspaceMock />
        </div>
      </div>
    </section>
  )
}
