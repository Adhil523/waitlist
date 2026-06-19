/**
 * The contrast: the manual WhatsApp/paper door vs. the Perch door.
 * A mock chat (chaos) animates beside a calm Perch status panel.
 */
import { motion } from 'framer-motion';
import { Reveal, stagger, fadeUp } from '../lib/motion';
import { CheckIcon } from './icons';

const CHAT = [
  { who: 'them', text: 'Hi table for 4? 🙏' },
  { who: 'us', text: 'Maybe 40 min, what’s the name' },
  { who: 'them', text: 'Sarah. are we close??' },
  { who: 'them', text: 'Hello? still waiting outside' },
  { who: 'us', text: 'Sorry which Sarah, 2 here' },
];

const WINS = [
  'Guests add themselves — no typing names',
  'Live position, not “maybe 40 minutes”',
  'One shared, fair queue for walk-ins',
  'No-shows flagged the moment they go quiet',
];

export default function Problem() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-coral">
          / The door today
        </p>
        <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
          Running a waitlist over chat is a{' '}
          <span className="text-gradient">second job</span>.
        </h2>
      </Reveal>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {/* Chaos: chat */}
        <Reveal className="relative">
          <div className="glass edge-light flex h-full flex-col rounded-3xl p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-fog">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                  <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Z" opacity="0.5" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-cloud">Host phone</p>
                <p className="text-xs text-haze">37 unread • during the rush</p>
              </div>
              <span className="ml-auto rounded-full bg-coral/15 px-2.5 py-1 text-[10px] font-semibold text-coral">
                MANUAL
              </span>
            </div>

            <motion.div
              variants={stagger(0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="flex flex-1 flex-col justify-end gap-2.5"
            >
              {CHAT.map((m, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-[13px] ${
                    m.who === 'us'
                      ? 'self-end rounded-br-sm bg-white/[0.08] text-cloud'
                      : 'self-start rounded-bl-sm bg-white/[0.04] text-fog'
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Reveal>

        {/* Calm: Perch panel */}
        <Reveal delay={0.12} className="relative">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl p-6 ring-1 ring-white/10">
            <div
              className="absolute inset-0 -z-10 opacity-50"
              style={{
                background:
                  'radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, var(--color-mint) 22%, transparent), transparent 60%)',
              }}
              aria-hidden
            />
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-mint/15 text-mint">
                <CheckIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-cloud">Perch queue</p>
                <p className="text-xs text-haze">runs itself • host supervises</p>
              </div>
              <span className="ml-auto rounded-full bg-mint/15 px-2.5 py-1 text-[10px] font-semibold text-mint">
                AUTOPILOT
              </span>
            </div>

            <motion.ul
              variants={stagger(0.12)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="flex flex-1 flex-col justify-center gap-3.5"
            >
              {WINS.map((w) => (
                <motion.li key={w} variants={fadeUp} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] text-cloud">{w}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
