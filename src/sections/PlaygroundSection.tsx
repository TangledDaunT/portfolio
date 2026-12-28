import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Dices, Gamepad2, Palette, Check, Copy } from 'lucide-react'
import PacmanGame from '../components/PacmanGame'

const DiceRoller = () => {
  const [dice, setDice] = useState([1, 1])
  const [rolling, setRolling] = useState(false)
  const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅']

  const roll = () => {
    setRolling(true)
    const spin = setInterval(() => {
      setDice([Math.floor(Math.random() * 6) + 1, Math.floor(Math.random() * 6) + 1])
    }, 80)
    setTimeout(() => {
      clearInterval(spin)
      setDice([Math.floor(Math.random() * 6) + 1, Math.floor(Math.random() * 6) + 1])
      setRolling(false)
    }, 550)
  }

  return (
    <div className="flex w-full flex-col items-center gap-6 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
      <div className="flex gap-8" aria-live="polite">
        {dice.map((d, i) => (
          <motion.div
            key={i}
            animate={{ rotate: rolling ? [0, -14, 14, 0] : 0, y: rolling ? [0, -12, 0] : 0 }}
            transition={{ duration: 0.55 }}
            className="text-[96px] leading-none text-neutral-900"
          >
            {faces[d - 1]}
          </motion.div>
        ))}
      </div>
      <p className="text-xl font-semibold">Total: {dice[0] + dice[1]}</p>
      <button
        onClick={roll}
        disabled={rolling}
        className="rounded-full bg-neutral-900 px-7 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:opacity-50"
      >
        {rolling ? 'Rolling...' : 'Roll dice'}
      </button>
    </div>
  )
}

const ColorGenerator = () => {
  const [palette, setPalette] = useState(['#1c1917', '#d97706', '#f59e0b', '#e7e5e4', '#78716c'])
  const [copied, setCopied] = useState<string | null>(null)

  const generate = () => {
    const base = Math.floor(Math.random() * 360)
    setPalette([0, 40, 90, 180, 300].map((offset) => {
      const hue = (base + offset) % 360
      const sat = 35 + Math.floor(Math.random() * 45)
      const light = 25 + Math.floor(Math.random() * 55)
      return `hsl(${hue}, ${sat}%, ${light}%)`
    }))
    setCopied(null)
  }

  const copy = async (color: string) => {
    try {
      await navigator.clipboard.writeText(color)
      setCopied(color)
    } catch {
      setCopied(null)
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-6 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
      <div className="flex w-full max-w-xl gap-3">
        {palette.map((color) => (
          <motion.button
            key={color}
            layout
            whileHover={{ scale: 1.06, y: -4 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => copy(color)}
            title="Click to copy"
            aria-label={`Copy colour ${color}`}
            className="flex h-28 flex-1 items-end justify-center rounded-2xl pb-2"
            style={{ backgroundColor: color }}
          >
            <span className="flex items-center gap-1 rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] text-white">
              {copied === color ? <Check size={10} /> : <Copy size={10} />}
              {color.replace('hsl(', '').replace(')', '')}
            </span>
          </motion.button>
        ))}
      </div>
      <button
        onClick={generate}
        className="rounded-full bg-neutral-900 px-7 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
      >
        Generate palette
      </button>
      <p className="text-sm text-neutral-400">Click any colour to copy it.</p>
    </div>
  )
}

const games = [
  { id: 'pacman', name: 'Pac-Man', description: 'Classic arcade. Eat the dots, dodge the ghosts.', Icon: Gamepad2 },
  { id: 'dice', name: 'Dice Roller', description: 'Two dice, one decision. Roll and see.', Icon: Dices },
  { id: 'colors', name: 'Colour Generator', description: 'Generate a palette, click to copy any colour.', Icon: Palette },
] as const

type GameId = (typeof games)[number]['id']

export default function PlaygroundSection() {
  const [active, setActive] = useState<GameId | null>(null)

  return (
    <section id="playground" className="border-t border-neutral-200 py-16">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-neutral-400">Playground</h2>
      <p className="mb-10 max-w-xl leading-relaxed text-neutral-600">
        The games from the old portfolio, back by popular demand. Take a break, they run right here.
      </p>
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {games.map(({ id, name, description, Icon }) => (
          <motion.button
            key={id}
            onClick={() => setActive(active === id ? null : id)}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            aria-expanded={active === id}
            className={`rounded-3xl border p-6 text-left shadow-sm transition ${
              active === id
                ? 'border-neutral-900 bg-neutral-900 text-white'
                : 'border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400'
            }`}
          >
            <Icon size={26} className={active === id ? 'text-amber-400' : 'text-amber-600'} />
            <h3 className="mt-4 font-semibold">{name}</h3>
            <p className={`mt-1 text-sm leading-relaxed ${active === id ? 'text-neutral-300' : 'text-neutral-500'}`}>{description}</p>
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex justify-center overflow-x-auto"
          >
            {active === 'pacman' && <PacmanGame />}
            {active === 'dice' && <DiceRoller />}
            {active === 'colors' && <ColorGenerator />}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
