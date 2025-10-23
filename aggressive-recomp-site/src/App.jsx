import React, { useMemo, useState } from "react";
import { ArrowUpRight, Dumbbell, ShieldAlert, FlaskConical, HeartPulse, Zap, Scale, ListTree, Info, Moon, Sun, Printer, Link as LinkIcon } from "lucide-react";

const Container = ({ children }) => (
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/60 shadow-sm ${className}`}>{children}</div>
);

const CardHeader = ({ title, subtitle, icon: Icon }) => (
  <div className="flex items-start gap-3 p-5 border-b border-neutral-200 dark:border-neutral-800">
    {Icon && (
      <div className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800">
        <Icon className="h-5 w-5" />
      </div>
    )}
    <div>
      <h3 className="text-lg font-semibold leading-tight">{title}</h3>
      {subtitle && <p className="text-sm text-neutral-500 dark:text-neutral-400">{subtitle}</p>}
    </div>
  </div>
);

const CardBody = ({ children, className = "" }) => (
  <div className={`p-5 ${className}`}>{children}</div>
);

const Pill = ({ children, tone = "neutral" }) => {
  const tones = {
    neutral: "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200",
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200",
    orange: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-200",
    red: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200",
    purple: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-200"
  };
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${tones[tone]}`}>{children}</span>;
};

const Section = ({ id, title, icon: Icon, children, kicker }) => (
  <section id={id} className="scroll-mt-28">
    <div className="flex items-center gap-3 mb-4">
      {Icon && <Icon className="h-5 w-5" />}
      <div>
        {kicker && <p className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{kicker}</p>}
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>
    </div>
    {children}
  </section>
);

const Table = ({ columns, data }) => (
  <div className="overflow-x-auto">
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="text-left">
          {columns.map((c) => (
            <th key={c} className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 font-semibold text-neutral-700 dark:text-neutral-200">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="odd:bg-neutral-50/60 dark:odd:bg-neutral-900/30">
            {row.map((cell, j) => (
              <td key={j} className="align-top px-3 py-2 border-b border-neutral-100 dark:border-neutral-800">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Anchor = ({ href, children }) => (
  <a href={href} className="inline-flex items-center gap-1 underline decoration-dotted underline-offset-4 hover:decoration-solid">
    {children}
    <ArrowUpRight className="h-3.5 w-3.5" />
  </a>
);

// --- Content Data ---
const COMPOUNDS = [
  {
    name: "SLU-PP-332",
    tag: "ERRα/γ agonist - mitochondrial biogenesis",
    icon: FlaskConical,
    bullets: [
      "Dose: 10-20mg/day",
      "Timing: Morning, fasted or pre-workout",
      "Cycle: 8-12 weeks, then 4 weeks off",
      "Stacks well with GLP-1 agonists (Retatrutide) for enhanced fat oxidation"
    ]
  },
  {
    name: "MK-2866 (Ostarine)",
    tag: "Selective Androgen Receptor Modulator (recomp focus)",
    icon: FlaskConical,
    bullets: [
      "Dose: 20-25mg/day (conservative for recomp)",
      "Timing: Morning with food",
      "Cycle: 8 weeks MAX, then 4-6 weeks off with PCT",
      "PCT Required: Light Nolvadex (10mg/day for 2-3 weeks) or natural test boosters",
      "Monitor: Get bloodwork at week 4 and post-cycle"
    ]
  },
  {
    name: "HGH",
    tag: "Human Growth Hormone",
    icon: HeartPulse,
    bullets: [
      "4IU/day split: 2IU upon waking + 2IU pre-workout OR pre-bed",
      "Fasted cardio: Optional 30min post-morning injection",
      "Insulin sensitivity: Monitor closely with GLP-1 usage",
      "Duration: Can run continuously but assess after 3-6 months"
    ]
  }
];

const DAYS = [
  {
    id: "day1",
    title: "Day 1: Chest Emphasis (Full Body)",
    total: 27,
    rows: [
      ["Chest Press Machine", "4", "8-10", "3-1-2-0", "Focus muscle, push to near failure"],
      ["Incline Chest Press Machine", "4", "10-12", "3-1-2-0", "Upper chest priority"],
      ["Pec Fly Machine", "3", "12-15", "3-1-2-0", "Squeeze contraction hard"],
      ["Leg Press", "4", "12-15", "3-0-2-0", "Quad-dominant foot placement"],
      ["Hamstring Curl (Lying)", "3", "12-15", "3-1-2-0", ""],
      ["Cable Tricep Pushdown", "3", "12-15", "2-0-2-0", ""],
      ["Lat Pulldown (Wide Grip)", "3", "10-12", "3-1-2-0", "Maintain back volume"],
      ["Cable Crunch", "3", "15-20", "2-1-2-0", "Weighted"]
    ]
  },
  {
    id: "day2",
    title: "Day 2: Back Emphasis (Full Body)",
    total: 28,
    rows: [
      ["Chest-Supported Row Machine", "4", "8-10", "3-1-2-0", "Retract scapula hard"],
      ["Lat Pulldown (Close Grip)", "4", "10-12", "3-1-2-0", "Full stretch and contraction"],
      ["Seated Cable Row", "4", "10-12", "3-1-2-0", "Middle back emphasis"],
      ["Machine Pullover", "3", "12-15", "3-1-2-0", "Lat isolation"],
      ["Leg Extension", "3", "15-20", "2-1-2-0", "Pre-exhaust quads"],
      ["Hack Squat", "4", "10-12", "3-0-2-0", "Glute/quad development"],
      ["Machine Shoulder Press", "3", "10-12", "3-0-2-0", ""],
      ["Cable Bicep Curl", "3", "12-15", "2-1-2-0", ""]
    ]
  },
  {
    id: "day3",
    title: "Day 3: Shoulder Emphasis (Full Body)",
    total: 28,
    rows: [
      ["Machine Shoulder Press", "4", "8-10", "3-1-2-0", "Full ROM"],
      ["Lateral Raise Machine", "4", "12-15", "2-1-2-1", "Constant tension"],
      ["Reverse Pec Fly (Rear Delts)", "4", "12-15", "3-1-2-0", "Shoulder health"],
      ["Cable Front Raise", "3", "12-15", "2-1-2-0", "Anterior delt"],
      ["Romanian Deadlift (Smith)", "4", "10-12", "3-1-2-0", "Ham/glute builder"],
      ["Seated Leg Curl", "3", "12-15", "3-1-2-0", ""],
      ["Machine Chest Press", "3", "12-15", "3-0-2-0", "Maintain chest"],
      ["Cable Rope Overhead Extension", "3", "12-15", "2-1-2-0", "Long head triceps"]
    ]
  },
  {
    id: "day4",
    title: "Day 4: Arms Emphasis (Full Body)",
    total: 31,
    rows: [
      ["Cable Preacher Curl", "4", "10-12", "3-1-2-0", "Bicep peak"],
      ["Machine Bicep Curl", "4", "12-15", "2-1-2-1", "Constant tension"],
      ["Tricep Dip Machine", "4", "8-10", "3-1-2-0", "Heavy mass builder"],
      ["Cable Tricep Kickback", "3", "12-15", "2-1-2-1", "Lateral head"],
      ["Leg Press", "4", "15-20", "2-0-2-0", "Volume for legs"],
      ["Walking Lunges (Smith)", "3", "12/leg", "2-0-2-0", "Glute activation"],
      ["Seated Row Machine", "3", "12-15", "3-1-2-0", "Back maintenance"],
      ["Incline Chest Press Machine", "3", "12-15", "3-0-2-0", "Upper chest volume"],
      ["Hanging Leg Raise (Captain's Chair)", "3", "12-20", "2-0-2-0", "Core strength"]
    ]
  }
];

const INTENSITY = [
  { title: "Drop Sets", text: "Last set of focus muscle, drop weight ~30% and hit failure." },
  { title: "Rest-Pause", text: "Hit failure, rest 15 sec, do 3-4 more reps, repeat 2x." },
  { title: "Tempo Contrast", text: "Final set use 5-second negatives." },
];

const PROGRESSION = [
  { phase: "Weeks 1-2", text: "Learn movements, perfect form, leave 2 reps in the tank." },
  { phase: "Weeks 3-6", text: "Push to ~1 rep from failure on focus muscle sets." },
  { phase: "Week 7+", text: "Layer intensity techniques on priority muscle groups." },
];

const NUTRITION = [
  { label: "Protein", text: "200-220g/day (≈2.3-2.5 g/kg) – non-negotiable." },
  { label: "Carbs", text: "150-200g on training days – time around workouts." },
  { label: "Fats", text: "50-70g/day for hormone support." },
  { label: "Pre-workout", text: "30-40g carbs + 20g protein 60-90min before." },
  { label: "Intra", text: "EAAs + electrolytes." },
  { label: "Post-workout", text: "40g protein + 60g carbs within 60min." },
];

const RECOVERY = [
  { label: "Sleep", text: "8+ hours/night." },
  { label: "Bloodwork", text: "Every 6-8 weeks minimum." },
  { label: "Joint support", text: "Glucosamine/Chondroitin + Omega-3s." },
  { label: "Hydration", text: "4-5 L/day." },
  { label: "Deload", text: "Every 5th week reduce volume by ~40%." },
];

const RED_FLAGS = [
  "Severe joint pain",
  "Chest pain or palpitations",
  "Extreme lethargy beyond normal fatigue",
  "Visual disturbances",
];

export default function AggressiveRecompProtocol() {
  const [dark, setDark] = useState(false);

  const nav = useMemo(() => [
    { id: "top", label: "Overview", icon: ListTree },
    { id: "compounds", label: "Compounds", icon: FlaskConical },
    { id: "training", label: "The Brutal 4", icon: Dumbbell },
    { id: "intensity", label: "Intensity & Progression", icon: Zap },
    { id: "nutrition", label: "Nutrition", icon: Scale },
    { id: "recovery", label: "Recovery & Safety", icon: ShieldAlert },
    { id: "disclaimer", label: "Medical Disclaimer", icon: Info },
  ], []);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900 text-neutral-900 dark:text-neutral-100">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-950/40 border-b border-neutral-200/70 dark:border-neutral-800">
          <Container>
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-neutral-900 dark:bg-white grid place-items-center text-white dark:text-neutral-900 font-bold">AR</div>
                <div>
                  <p className="text-xs tracking-wider uppercase text-neutral-500 dark:text-neutral-400">Protocol</p>
                  <h1 className="text-lg font-bold">AGGRESSIVE RECOMP</h1>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => window.print()} className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  <Printer className="h-4 w-4" /> Print
                </button>
                <button onClick={() => setDark((v) => !v)} className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} {dark ? "Light" : "Dark"}
                </button>
              </div>
            </div>
          </Container>
        </header>

        {/* Subnav */}
        <nav className="sticky top-16 z-30 bg-white/70 dark:bg-neutral-950/50 backdrop-blur border-b border-neutral-200/70 dark:border-neutral-800" role="navigation" aria-label="Section navigation">
          <Container>
            <div className="flex gap-3 overflow-x-auto py-2">
              {nav.map(({ id, label, icon: Icon }) => (
                <a key={id} href={`#${id}`} className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 whitespace-nowrap">
                  <Icon className="h-4 w-4" /> {label}
                </a>
              ))}
            </div>
          </Container>
        </nav>

        {/* Hero */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 opacity-30 blur-3xl dark:opacity-20" aria-hidden>
            <div className="h-48 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-emerald-400" />
          </div>
          <Container>
            <div id="top" className="py-10 md:py-14 grid md:grid-cols-3 gap-6 items-start">
              <Card className="md:col-span-2">
                <CardHeader icon={Dumbbell} title="Aggressive Recomp Protocol" subtitle="Machine-dominant hypertrophy split + nutrition & recovery" />
                <CardBody>
                  <div className="prose prose-neutral dark:prose-invert max-w-none">
                    <p className="text-neutral-600 dark:text-neutral-300">Training frequency <strong>4 days/week</strong> (Mon/Tue, Thu/Fri). Rest between sets: <strong>90–120s compounds</strong>, <strong>60–90s isolation</strong>. Tempo: <strong>3-1-2-0</strong>. Progressive overload: add weight or 1 rep/week.</p>
                    <ul>
                      <li><strong>Form over ego:</strong> log machine settings, control eccentrics, avoid momentum, keep mind–muscle connection.</li>
                      <li><strong>Biggest challenge:</strong> hitting protein targets under GLP‑1 appetite suppression.</li>
                    </ul>
                  </div>
                </CardBody>
              </Card>
              <Card>
                <CardHeader icon={ShieldAlert} title="Medical & Legal Disclaimer" />
                <CardBody>
                  <div className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 space-y-3">
                    <p><strong>Informational only.</strong> This page reproduces your provided regimen for design/organization. It is <u>not</u> medical advice, and some substances (e.g., SARMs, HGH) may be <strong>regulated or prohibited</strong> in your jurisdiction. Use only under care of a licensed clinician and in compliance with local law.</p>
                    <p>Stop immediately and seek medical help if red‑flag symptoms occur.</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Pill tone="red">Safety First</Pill>
                      <Pill tone="orange">Bloodwork</Pill>
                      <Pill tone="purple">Doctor Supervision</Pill>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          </Container>
        </div>

        {/* Main Sections */}
        <main className="pb-24">
          <Container>
            <div className="space-y-10">
              <Section id="compounds" icon={FlaskConical} title="Compound Usage Recommendations" kicker="Stack">
                <div className="grid md:grid-cols-3 gap-6">
                  {COMPOUNDS.map((c) => (
                    <Card key={c.name}>
                      <CardHeader icon={c.icon} title={c.name} subtitle={c.tag} />
                      <CardBody>
                        <ul className="list-disc pl-5 space-y-2 text-sm">
                          {c.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </CardBody>
                    </Card>
                  ))}
                </div>
              </Section>

              <Section id="training" icon={Dumbbell} title="The Brutal 4: Machine‑Dominant Hypertrophy Split" kicker="Training">
                <Card>
                  <CardBody>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4">Rest: <strong>90–120s</strong> compounds, <strong>60–90s</strong> isolation · Tempo: <strong>3‑1‑2‑0</strong> · Aim to add load or <strong>+1 rep/week</strong>.</p>
                    <div className="space-y-8">
                      {DAYS.map((d) => (
                        <div key={d.id} id={d.id} className="scroll-mt-28">
                          <h3 className="text-xl font-semibold mb-2">{d.title}</h3>
                          <Table
                            columns={["Exercise", "Sets", "Reps", "Tempo", "Notes"]}
                            data={d.rows}
                          />
                          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">Total working sets: <strong>{d.total}</strong></p>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </Section>

              <Section id="intensity" icon={Zap} title="Intensity Techniques & Progression" kicker="Execution">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader title="Intensity Techniques (use sparingly)" />
                    <CardBody>
                      <ul className="list-disc pl-5 space-y-2 text-sm">
                        {INTENSITY.map((x) => (
                          <li key={x.title}><strong>{x.title}:</strong> {x.text}</li>
                        ))}
                      </ul>
                    </CardBody>
                  </Card>
                  <Card>
                    <CardHeader title="Progression Protocol" />
                    <CardBody>
                      <ul className="list-disc pl-5 space-y-2 text-sm">
                        {PROGRESSION.map((p) => (
                          <li key={p.phase}><strong>{p.phase}:</strong> {p.text}</li>
                        ))}
                      </ul>
                    </CardBody>
                  </Card>
                </div>
              </Section>

              <Section id="nutrition" icon={Scale} title="Nutrition Considerations with Your Stack" kicker="Fuel">
                <Card>
                  <CardBody>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Macros & Targets</h4>
                        <ul className="list-disc pl-5 space-y-2 text-sm">
                          {NUTRITION.slice(0,3).map((n) => (
                            <li key={n.label}><strong>{n.label}:</strong> {n.text}</li>
                          ))}
                        </ul>
                        <div className="mt-3">
                          <Pill tone="blue">GLP‑1 appetite suppression → prioritize protein</Pill>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Training Fuel</h4>
                        <ul className="list-disc pl-5 space-y-2 text-sm">
                          {NUTRITION.slice(3).map((n) => (
                            <li key={n.label}><strong>{n.label}:</strong> {n.text}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </Section>

              <Section id="recovery" icon={ShieldAlert} title="Recovery & Safety" kicker="Health">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader title="Recovery Checklist" />
                    <CardBody>
                      <ul className="list-disc pl-5 space-y-2 text-sm">
                        {RECOVERY.map((r) => (
                          <li key={r.label}><strong>{r.label}:</strong> {r.text}</li>
                        ))}
                      </ul>
                    </CardBody>
                  </Card>
                  <Card>
                    <CardHeader title="Red Flags – Stop & Seek Care" />
                    <CardBody>
                      <ul className="list-disc pl-5 space-y-2 text-sm">
                        {RED_FLAGS.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </CardBody>
                  </Card>
                </div>
              </Section>

              <Section id="disclaimer" icon={Info} title="Important Notes" kicker="Read this">
                <Card>
                  <CardBody>
                    <div className="prose prose-neutral dark:prose-invert max-w-none text-sm">
                      <ul>
                        <li>Content provided by you has been formatted for presentation. No additional dosing guidance has been added.</li>
                        <li>Consult a qualified healthcare professional before initiating, changing, or ceasing any drug or supplement.</li>
                        <li>Comply with all applicable laws and anti‑doping rules.</li>
                      </ul>
                    </div>
                    <div className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
                      Need this localized or branded? I can add your logo, color system, or export a printable PDF layout.
                    </div>
                  </CardBody>
                </Card>
              </Section>
            </div>
          </Container>
        </main>

        {/* Footer */}
        <footer className="border-t border-neutral-200 dark:border-neutral-800 py-8">
          <Container>
            <div className="text-sm text-neutral-500 dark:text-neutral-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <p>© {new Date().getFullYear()} Aggressive Recomp • For educational presentation only</p>
              <div className="flex items-center gap-3">
                <Anchor href="#top"><LinkIcon className="h-4 w-4" /> Back to top</Anchor>
              </div>
            </div>
          </Container>
        </footer>
      </div>
    </div>
  );
}
