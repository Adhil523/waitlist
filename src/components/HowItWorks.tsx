/**
 * How it works — the three-step loop, shown as a fanned stack of DisplayCards
 * (@/components/ui/display-cards) on the right, with the narrative on the left.
 * Cards are branded to the Perch palette (ember -> violet -> mint, the "ready"
 * payoff up front). Hover lifts a card out of the stack.
 */
import { QrCode, MapPin, BellRing } from 'lucide-react';
import DisplayCards from '@/components/ui/display-cards';
import { Reveal } from '../lib/motion';

const STEPS = [
  {
    n: '01',
    title: 'Scan the QR',
    body: 'A guest scans the code at the host stand. The branded queue page opens in their browser — party size, a phone number, done. No app, no account.',
    accent: 'text-ember',
  },
  {
    n: '02',
    title: 'Wander anywhere',
    body: 'They walk the block, sit in the car, grab a drink next door — watching their live position and an honest wait estimate tick down in real time.',
    accent: 'text-violet',
  },
  {
    n: '03',
    title: 'Get the call-up',
    body: 'The table frees, the host taps once, the guest’s phone pings. They reply “on my way”, “need 5”, or “cancel” — so nobody’s seat sits empty.',
    accent: 'text-mint',
  },
];

// Back -> front. The mint "table’s ready" payoff sits on top of the stack.
const cards = [
  {
    icon: <QrCode className="size-4 text-ember" />,
    title: 'Scan the QR',
    description: 'Join in ~10 seconds',
    date: 'Step 01',
    iconClassName: 'bg-ember/20 text-ember',
    titleClassName: 'text-ember',
    className:
      "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <MapPin className="size-4 text-violet" />,
    title: 'Wander anywhere',
    description: 'We hold your spot',
    date: 'Step 02',
    iconClassName: 'bg-violet/20 text-violet',
    titleClassName: 'text-violet',
    className:
      "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <BellRing className="size-4 text-mint" />,
    title: 'Table’s ready',
    description: 'Walk back, get seated',
    date: 'Step 03',
    iconClassName: 'bg-mint/20 text-mint',
    titleClassName: 'text-mint',
    className:
      '[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        {/* Narrative */}
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember">/ How it works</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Three steps between <span className="text-gradient">hungry</span> and seated.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-fog">
            The whole loop has one job: make it safe to leave the door and certain
            you’ll be called back.
          </p>

          <ol className="mt-9 space-y-5">
            {STEPS.map((s) => (
              <li key={s.n} className="flex gap-4">
                <span className={`font-mono text-sm font-bold ${s.accent}`}>{s.n}</span>
                <div>
                  <h3 className="font-semibold text-cloud">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-fog">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Fanned cards */}
        <Reveal delay={0.1} className="flex min-h-[22rem] items-center justify-center">
          <div className="scale-[0.78] sm:scale-90 lg:scale-100">
            <DisplayCards cards={cards} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
