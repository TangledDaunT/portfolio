import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Github, Mail, MapPin } from 'lucide-react'
import Hero3D from './components/Hero3D'
import PlaygroundSection from './sections/PlaygroundSection'

const projects = [
  {
    name: 'ESP32 bedroom system',
    tag: 'Hardware I soldered myself, running my room',
    year: '2026',
    body: 'An ESP32 board behind my bed controls the lights and reads motion, touch and air quality, with OTA updates over Wi-Fi. I soldered every wire. It broke twice. I fixed it twice. It now knows when I am asleep and keeps the light off.',
    stack: ['ESP32', 'IoT', 'Python', 'Home automation'],
  },
  {
    name: 'Voice journal',
    tag: 'My day, transcribed and searchable, data stays mine',
    year: '2026',
    body: 'Records my day, cleans the audio locally, transcribes it on a GPU with a large Whisper model and summarises it with an LLM. Speaker-wise and searchable, with room sensor data alongside. All of it stays on my own machines.',
    stack: ['Whisper', 'LLM summarisation', 'Local-first', 'Python'],
  },
  {
    name: 'Sellbird',
    tag: 'Cold email system I operated at work',
    year: '2026',
    body: 'An autonomous outreach system that sources real-world service businesses, verifies every address, writes per-company personalised emails from facts on their own site, and handles replies through to booked-call nudges. At The Open Limits I operated Sellbird for daily outreach, 500 personalised emails a day. I did not build Sellbird.',
    stack: ['Python', 'LLM agents', 'Email infrastructure', 'Dashboards'],
  },
  {
    name: 'AI Autonomous Advertising Agency',
    tag: 'Five agents, built and tested, human approval before publish',
    year: '2026',
    body: 'Five specialised agents that research a product, write the ad, review it like a customer, produce the video and analyse Meta performance. Built with 170 tests, a hard cost cap per ad and human approval before anything is published.',
    stack: ['Agent orchestration', 'Slack', 'Meta API', 'ElevenLabs'],
  },
  {
    name: 'The Open Limits',
    tag: 'B2B Shopify and automation agency',
    year: '2025 to 2026',
    body: 'I worked at The Open Limits, a B2B Shopify and automation agency. My work covered websites, Shopify builds and business automation for e-commerce and local service companies, including online booking, lead funnels, AI voice agents and AI search visibility.',
    stack: ['Shopify', 'Next.js', 'Automation', 'SEO and GEO'],
  },
  {
    name: 'Open-source contributions',
    tag: 'Claude and OpenAI repositories',
    year: '2026',
    body: 'Genuine fixes to open issues in official Anthropic and OpenAI repositories, one contribution per repository per day, each reproduced and covered by regression tests before a pull request is opened.',
    stack: ['Python', 'TypeScript', 'Testing'],
  },
]

const services = [
  ['AI automation', 'Agent systems that do real operational work: research, outreach, follow-up, reporting.'],
  ['Web and Shopify', 'Fast, clean websites and stores built to convert, not to decorate.'],
  ['Lead systems', 'Booking flows, funnels and AI voice agents that answer enquiries while you sleep.'],
  ['AI search visibility', 'Getting your business found and cited by AI search, not just Google.'],
]

const skills = ['Python', 'TypeScript', 'React and Next.js', 'FastAPI', 'LangGraph', 'RAG pipelines', 'LLM agents', 'Shopify', 'PostgreSQL', 'ESP32 and IoT']

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(true); return }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShown(true); observer.disconnect() } },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(26px)',
        transition: `opacity .8s ease ${delay}ms, transform .8s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-amber-600" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
  )
}

function Marquee() {
  const words = ['AI agents', 'Automation', 'Shopify', 'Cold email', 'Lead funnels', 'Voice agents', 'AI search', 'ESP32', 'Open source']
  const row = [...words, ...words]
  return (
    <div className="marquee overflow-hidden border-y border-neutral-200 py-4" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-neutral-400">
            {word} <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
          </span>
        ))}
      </div>
    </div>
  )
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setStyle({ transform: `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-3px)` })
  }
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => setStyle({})}
      style={{ ...style, transition: 'transform .25s ease, box-shadow .25s ease', transformStyle: 'preserve-3d' }}
      className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm hover:shadow-xl"
    >
      {children}
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-neutral-900 antialiased selection:bg-amber-200">
      <ScrollProgress />
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-8">
        <span className="text-sm font-semibold tracking-tight">Shreyansh Misra</span>
        <nav className="flex gap-6 text-sm text-neutral-500">
          <a className="hover:text-neutral-900" href="#work">Work</a>
          <a className="hover:text-neutral-900" href="#services">Services</a>
          <a className="hover:text-neutral-900" href="#playground">Playground</a>
          <a className="hover:text-neutral-900" href="#contact">Contact</a>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-6">
        <section className="pb-20 pt-10 sm:pt-16">
          <Reveal>
            <p className="mb-5 flex items-center gap-2 text-sm text-neutral-500"><MapPin size={14} /> Greater Noida, India</p>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">I build AI systems that do the work businesses hate doing.</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-neutral-600">
              Third-year B.Tech Computer Science student at Galgotias University. I build things that have to work outside a demo: a voice journal, an ESP32 board that runs my room, and agent systems. At The Open Limits I operated a cold-email system sending 500 personalised emails a day. I am looking for a Forward Deployed Engineer, AI Engineer or Full Stack internship, Delhi NCR or remote.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700">See the work</a>
              <a href="https://www.linkedin.com/in/shreyanshmisraa/" target="_blank" rel="noreferrer" className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-900">Open to internships, Delhi NCR + Remote</a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-6">
              <Hero3D />
              <p className="text-center text-xs uppercase tracking-widest text-neutral-400">Move your pointer, the shape follows</p>
            </div>
          </Reveal>
        </section>
        <Marquee />
        <section id="work" className="border-t border-neutral-200 py-16">
          <h2 className="mb-10 text-sm font-semibold uppercase tracking-widest text-neutral-400">Selected work</h2>
          <div className="space-y-6">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <TiltCard>
                <article>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
                    <span className="shrink-0 text-sm text-neutral-400">{p.year}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-amber-700">{p.tag}</p>
                  <p className="mt-3 leading-relaxed text-neutral-600">{p.body}</p>
                  <p className="mt-3 text-sm text-neutral-400">{p.stack.join('  ·  ')}</p>
                </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="services" className="border-t border-neutral-200 py-16">
          <h2 className="mb-10 text-sm font-semibold uppercase tracking-widest text-neutral-400">What I do</h2>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {services.map(([title, body]) => (
              <div key={title}>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-neutral-600">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-sm leading-relaxed text-neutral-400">{skills.join('  ·  ')}</p>
        </section>
        <section className="border-t border-neutral-200 py-16">
          <h2 className="mb-8 text-sm font-semibold uppercase tracking-widest text-neutral-400">Background</h2>
          <div className="space-y-5 text-neutral-600">
            <p><span className="font-medium text-neutral-900">The Open Limits.</span> I worked at this B2B agency until December 2026, building websites, Shopify stores and automation for service and e-commerce businesses. I did not run the agency.</p>
            <p><span className="font-medium text-neutral-900">Galgotias University.</span> B.Tech, Core Computer Science, batch of 2028. Focused on GenAI and agentic systems.</p>
          </div>
        </section>
        <PlaygroundSection />
        <section id="contact" className="border-t border-neutral-200 py-16">
          <h2 className="text-3xl font-semibold tracking-tight">Building AI systems that touch real users?</h2>
          <p className="mt-3 max-w-lg leading-relaxed text-neutral-600">I am looking for a Forward Deployed Engineer, AI Engineer or Full Stack internship, Delhi NCR or remote, for 3 to 6 months. Happy to walk through any of these projects on a call.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/shreyanshmisraa/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"><Mail size={15} /> Message me on LinkedIn</a>
            <a href="https://github.com/TangledDaunT" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-900"><Github size={15} /> TangledDaunT <ArrowUpRight size={14} /></a>
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-3xl px-6 pb-10 text-sm text-neutral-400">Shreyansh Misra · Greater Noida · {new Date().getFullYear()}</footer>
    </div>
  )
}
