import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Heart,
  ShieldCheck,
  Compass,
  ArrowRight,
  Mail,
  Check,
  Sprout,
  Sun,
  TrendingUp,
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

const viewport = { once: true, margin: '-80px' }

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.62, 0.35, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function BrandMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-coral-soft to-coral-deep shadow-glow">
        <Heart className="h-4 w-4 text-cream" fill="currentColor" strokeWidth={0} />
      </span>
      <span className="font-serif text-2xl font-semibold tracking-tight text-ink">Biya</span>
    </span>
  )
}

const differentiators = [
  {
    icon: Sun,
    title: 'Positivity-first by design',
    body: 'Every interaction is shaped to leave people feeling better than it found them — warm prompts, gentle pacing, and moments that invite kindness instead of judgment.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety & kindness, by default',
    body: 'Thoughtful defaults, clear boundaries, and respectful tooling come standard — so people can show up as themselves without bracing for the worst.',
  },
  {
    icon: Compass,
    title: 'Intentional matching',
    body: 'Less infinite scroll, more meaningful connection. We favor signal over noise and quality of attention over volume of swipes.',
  },
  {
    icon: Sprout,
    title: 'Built to grow on you',
    body: 'A social fabric that rewards consistency and care, designed so the experience deepens the more authentically you engage.',
  },
]

export default function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!valid) {
      setError('Please enter a valid email so we can reach you.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <div className="grain relative min-h-screen overflow-x-hidden bg-cream">
      {/* ambient gradient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-40 h-[34rem] w-[34rem] animate-float-slow rounded-full bg-gradient-to-br from-coral-soft/40 to-amberwarm/20 blur-3xl" />
        <div className="absolute -right-40 top-[28rem] h-[30rem] w-[30rem] animate-float rounded-full bg-gradient-to-br from-amberwarm/25 to-coral/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] animate-float-slow rounded-full bg-gradient-to-tr from-coral/10 to-coral-soft/25 blur-3xl" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" aria-label="Biya home">
            <BrandMark />
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-ink-soft md:flex">
            <a href="#mission" className="transition-colors hover:text-coral-deep">Mission</a>
            <a href="#why-now" className="transition-colors hover:text-coral-deep">Why now</a>
            <a href="#difference" className="transition-colors hover:text-coral-deep">The difference</a>
            <a href="#investors" className="transition-colors hover:text-coral-deep">Investors &amp; careers</a>
          </div>
          <a
            href="#waitlist"
            className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-cream transition-all hover:bg-coral-deep"
          >
            Join waitlist
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 md:pt-28">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-coral/20 bg-coral/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-coral-deep">
            <Sparkles className="h-3.5 w-3.5" />
            Stealth mode · Tampa, FL
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-7 max-w-4xl text-balance font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Dating, designed to{' '}
            <span className="relative whitespace-nowrap">
              <span className="bg-gradient-to-r from-coral via-coral-deep to-amberwarm bg-clip-text text-transparent">
                feel good.
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" aria-hidden>
                <path d="M3 8C60 3 120 3 180 6s90 4 117 1" stroke="#F2674E" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
              </svg>
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
            Biya is a positive social network, designed for dating — a calmer,
            kinder alternative to toxic swipe culture. We&apos;re building a place
            where connection feels human again.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="#waitlist"
              className="group inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-base font-semibold text-cream shadow-lift transition-all hover:-translate-y-0.5 hover:bg-coral-deep hover:shadow-glow"
            >
              Join the waitlist
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#investors"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 text-base font-semibold text-ink transition-all hover:border-coral/40 hover:text-coral-deep"
            >
              Investor &amp; careers
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <p className="mt-10 text-sm text-ink-muted">
            Backed by people who care about how dating feels — not just how often you swipe.
          </p>
        </Reveal>

        {/* floating proof card */}
        <Reveal delay={0.4} className="mt-16">
          <div className="relative mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { k: 'Positivity-first', v: 'A product built around how people feel.' },
              { k: 'Stealth build', v: 'Quietly shaping the experience, the right way.' },
              { k: 'Tampa, FL', v: 'Founded with intention on the Gulf Coast.' },
            ].map((c, i) => (
              <motion.div
                key={c.k}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                className="rounded-4xl border border-ink/5 bg-white/70 p-6 shadow-soft backdrop-blur-sm transition-shadow hover:shadow-lift"
              >
                <p className="font-serif text-lg font-semibold text-ink">{c.k}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.v}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Mission */}
      <section id="mission" className="relative border-y border-ink/5 bg-cream-deep/40">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-deep">
              Why we exist
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 max-w-3xl text-balance font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl">
              Dating apps made connection feel like a chore. We think it should feel like a gift.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed text-ink-soft">
                Swipe culture trained a generation to treat people like a feed —
                fast, disposable, and quietly corrosive. The result is burnout,
                anxiety, and a creeping sense that the whole thing is rigged
                against actually feeling good.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="text-lg leading-relaxed text-ink-soft">
                Biya is the antidote. We&apos;re a positive social network designed
                for dating, where kindness is the default, safety is the
                foundation, and every detail is tuned to spread a little more
                positivity into how people meet. Connection, designed to feel good.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why now */}
      <section id="why-now" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <Reveal>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-deep">
                Why now
              </span>
              <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl">
                The market is exhausted. The moment is open.
              </h2>
              <p className="mt-7 text-lg leading-relaxed text-ink-soft">
                A widely felt fatigue with transactional dating has created room
                for something kinder. People are actively looking for an
                experience that respects their time, their wellbeing, and their
                intentions. Positivity isn&apos;t a feature — it&apos;s the wave.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Heart, t: 'A shift in expectations', d: 'Daters increasingly want intention and warmth over endless options.' },
                { icon: ShieldCheck, t: 'Trust as table stakes', d: 'Safety and respect are now non-negotiable, not afterthoughts.' },
                { icon: TrendingUp, t: 'A category ready to turn', d: 'The incumbents optimized for engagement. The opening is wellbeing.' },
                { icon: Sun, t: 'Culture wants kinder', d: 'Positivity resonates — across how people connect, online and off.' },
              ].map((item, i) => (
                <motion.div
                  key={item.t}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={viewport}
                  transition={{ duration: 0.55, delay: 0.08 * i }}
                  className="rounded-4xl border border-ink/5 bg-white/60 p-6 shadow-soft backdrop-blur-sm"
                >
                  <item.icon className="h-6 w-6 text-coral" />
                  <p className="mt-4 font-serif text-lg font-semibold text-ink">{item.t}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.d}</p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Differentiators */}
      <section id="difference" className="relative border-y border-ink/5 bg-cream-deep/40">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-deep">
                The difference
              </span>
              <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl">
                Designed, deliberately, to feel good.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                Four principles guide everything we build — the same four an
                investor or a future leader can hold us to.
              </p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {differentiators.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.6, delay: 0.08 * i }}
                className="group relative overflow-hidden rounded-4xl border border-ink/5 bg-white/70 p-8 shadow-soft backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="absolute right-0 top-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full bg-gradient-to-br from-coral-soft/20 to-amberwarm/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
                <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-coral/10 to-amberwarm/10 text-coral-deep">
                  <d.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-ink">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{d.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investors & Careers */}
      <section id="investors" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-deep">
              Investors &amp; careers
            </span>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl">
              Build the kinder future of connection with us.
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-4xl border border-ink/5 bg-gradient-to-br from-white/80 to-cream-deep/50 p-9 shadow-soft">
              <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-coral/10 text-coral-deep">
                <TrendingUp className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-ink">For investors</h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
                We&apos;re raising to build category-defining positive social
                infrastructure for dating. If you back founders who care
                deeply about how products make people feel, we&apos;d love to
                share the vision and the early thinking behind Biya.
              </p>
              <a
                href="mailto:hello@biya.app?subject=Investing%20in%20Biya"
                className="group mt-7 inline-flex items-center gap-2 self-start rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-all hover:bg-coral-deep"
              >
                Request the investor brief
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="flex h-full flex-col rounded-4xl border border-ink/5 bg-gradient-to-br from-white/80 to-cream-deep/50 p-9 shadow-soft">
              <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-coral/10 text-coral-deep">
                <Sparkles className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-ink">We&apos;re hiring</h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
                We&apos;re assembling a founding team of exceptional leaders —
                across product, engineering, design, and growth — who want to
                prove that kindness scales. If building positivity-first
                products is your life&apos;s work, let&apos;s talk.
              </p>
              <a
                href="mailto:hello@biya.app?subject=Joining%20the%20Biya%20team"
                className="group mt-7 inline-flex items-center gap-2 self-start rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-all hover:border-coral/40 hover:text-coral-deep"
              >
                Explore leadership roles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pb-28">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-coral/10 bg-gradient-to-br from-ink to-[#3a2b22] px-7 py-16 shadow-lift md:px-16 md:py-20">
            {/* animated accent glow */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 animate-float rounded-full bg-coral/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 animate-float-slow rounded-full bg-amberwarm/20 blur-3xl" />
            <div className="relative mx-auto max-w-xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-coral-soft">
                <Sparkles className="h-3.5 w-3.5" />
                Be early
              </span>
              <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight text-cream md:text-5xl">
                Join the waitlist.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-cream/70">
                Be among the first to experience dating that&apos;s designed to
                feel good. No noise, no spam — just a kinder way to connect,
                landing soon.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.21, 0.62, 0.35, 1] }}
                  className="mx-auto mt-10 max-w-md rounded-3xl border border-coral/30 bg-cream/5 p-8 backdrop-blur"
                >
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-coral-soft to-coral-deep shadow-glow">
                    <Check className="h-7 w-7 text-cream" strokeWidth={2.5} />
                  </span>
                  <p className="mt-5 font-serif text-2xl font-semibold text-cream">
                    You&apos;re on the list — and we&apos;re so glad.
                  </p>
                  <p className="mt-3 text-cream/70">
                    Something kind is on its way. We&apos;ll reach out the moment
                    there&apos;s good news to share.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-md">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        aria-label="Email address"
                        className="w-full rounded-full border border-cream/10 bg-cream py-3.5 pl-12 pr-5 text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-coral"
                      />
                    </div>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-coral-soft"
                    >
                      Join
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                  {error && (
                    <p className="mt-3 text-sm text-coral-soft" role="alert">{error}</p>
                  )}
                  <p className="mt-4 text-xs text-cream/50">
                    We&apos;ll only email you about Biya. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink/5 bg-cream-deep/30">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <BrandMark />
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
                A positive social network, designed for dating. Spreading a
                little more positivity into how the world connects.
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm text-ink-soft md:items-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-coral" />
                Stealth mode · Tampa, FL
              </span>
              <a href="mailto:hello@biya.app" className="transition-colors hover:text-coral-deep">
                hello@biya.app
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ink/5 pt-6 text-xs text-ink-muted md:flex-row md:items-center">
            <p>© {new Date().getFullYear()} Biya. All rights reserved.</p>
            <p>Made with care for how dating feels.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
