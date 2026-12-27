import { useEffect, useState } from 'react'
import { ArrowUpRight, Github, Mail, MapPin } from 'lucide-react'

const projects = [
  {
    name: 'Sellbird',
    tag: 'Cold email system, in production',
    year: '2026',
    body: 'An autonomous outreach system that sources real-world service businesses, verifies every address, writes per-company personalised emails from facts on their own site, and handles replies through to booked-call nudges. Built and operated daily at The Open Limits.',
    stack: ['Python', 'LLM agents', 'Email infrastructure', 'Dashboards'],
  },
  {
    name: 'AI Autonomous Advertising Agency',
    tag: 'Multi-agent system, research phase',
    year: '2026',
    body: 'Five specialised agents that research consumer psychology, write cinematic ad scripts, review them as the customer, produce video, and analyse Meta performance. Designed with a hard cost cap per ad and human approval before anything is published.',
    stack: ['Agent orchestration', 'Slack', 'Meta API', 'ElevenLabs'],
  },
  {
    name: 'The Open Limits',
    tag: 'B2B Shopify and automation agency',
    year: '2025 to now',
    body: 'Websites, Shopify builds and business automation for e-commerce and local service companies. Online booking, lead funnels, AI voice agents and AI search visibility, sold and delivered end to end.',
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
  const [shown, setShown] = useState(false)
  useEffect(() => { const t = setTimeout(() => setShown(true), delay); return () => clearTimeout(t) }, [delay])
  return <div style={{ opacity: shown ? 1 : 0, transform: shown ? 'none' : 'translateY(14px)', transition: 'opacity .7s ease, transform .7s ease' }}>{children}</div>
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-neutral-900 antialiased selection:bg-amber-200">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-8">
        <span className="text-sm font-semibold tracking-tight">Shreyansh Misra</span>
        <nav className="flex gap-6 text-sm text-neutral-500">
          <a className="hover:text-neutral-900" href="#work">Work</a>
          <a className="hover:text-neutral-900" href="#services">Services</a>
          <a className="hover:text-neutral-900" href="#contact">Contact</a>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-6">
        <section className="pb-20 pt-10 sm:pt-16">
          <Reveal>
            <p className="mb-5 flex items-center gap-2 text-sm text-neutral-500"><MapPin size={14} /> Greater Noida, India</p>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">I build AI systems that do the work businesses hate doing.</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-neutral-600">
              I run The Open Limits, a B2B Shopify and automation agency, and build agent systems like Sellbird, our cold email engine. B.Tech Computer Science at Galgotias University, currently interning at an agency building automation systems for businesses.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700">See the work</a>
              <a href="mailto:shreyansh@theopenlimits.com" className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-900">shreyansh@theopenlimits.com</a>
            </div>
          </Reveal>
        </section>
        <section id="work" className="border-t border-neutral-200 py-16">
          <h2 className="mb-10 text-sm font-semibold uppercase tracking-widest text-neutral-400">Selected work</h2>
          <div className="space-y-12">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <article>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
                    <span className="shrink-0 text-sm text-neutral-400">{p.year}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-amber-700">{p.tag}</p>
                  <p className="mt-3 leading-relaxed text-neutral-600">{p.body}</p>
                  <p className="mt-3 text-sm text-neutral-400">{p.stack.join('  ·  ')}</p>
                </article>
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
            <p><span className="font-medium text-neutral-900">The Open Limits.</span> B2B agency selling websites, Shopify and automation to service and e-commerce businesses in India, the US, UK and Australia.</p>
            <p><span className="font-medium text-neutral-900">Agency internship.</span> Building automation systems for client businesses, alongside freelance web design and development.</p>
            <p><span className="font-medium text-neutral-900">Galgotias University.</span> B.Tech, Core Computer Science, batch of 2028. Focused on GenAI and agentic systems.</p>
          </div>
        </section>
        <section id="contact" className="border-t border-neutral-200 py-16">
          <h2 className="text-3xl font-semibold tracking-tight">Have a business that runs on manual work?</h2>
          <p className="mt-3 max-w-lg leading-relaxed text-neutral-600">Tell me what eats your team's time. If it can be automated properly, I will show you how.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:shreyansh@theopenlimits.com" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"><Mail size={15} /> Email me</a>
            <a href="https://github.com/TangledDaunT" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:border-neutral-900"><Github size={15} /> TangledDaunT <ArrowUpRight size={14} /></a>
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-3xl px-6 pb-10 text-sm text-neutral-400">Shreyansh Misra · Greater Noida · {new Date().getFullYear()}</footer>
    </div>
  )
}
