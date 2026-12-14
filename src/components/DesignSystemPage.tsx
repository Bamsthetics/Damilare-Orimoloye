import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';

interface DesignSystemPageProps {
  onBack: () => void;
}

interface ColorToken {
  name: string;
  token: string;
  hex: string;
  usage: string;
  contrastNote: string;
  darkText?: boolean;
}

const COLOR_GROUPS: { title: string; description: string; tokens: ColorToken[] }[] = [
  {
    title: 'Dark Canvas & Structural Surfaces',
    description: 'Pure black primary anchor paired with a subtle obsidian surface for single-level elevation.',
    tokens: [
      {
        name: 'Pure Black',
        token: '--color-midnight',
        hex: '#000000',
        usage: 'Hero canvas, sticky navbar, 20 LGAs Hub, footer, form inputs',
        contrastNote: '21:1 with #FFFFFF',
      },
      {
        name: 'Obsidian Surface',
        token: '--color-midnight-surface',
        hex: '#0B0E14',
        usage: 'Elevated dark cards, IBILE panel, floating hero credential bar',
        contrastNote: '19.3:1 with #FFFFFF',
      },
    ],
  },
  {
    title: 'Executive Cobalt Blue Scale',
    description: 'Vibrant, authoritative civic blue calibrated for crisp legibility on pure black and light porcelain surfaces.',
    tokens: [
      {
        name: 'Primary Cobalt',
        token: '--color-sapphire',
        hex: '#2563EB',
        usage: 'Primary CTA buttons, active filter tabs, interactive controls',
        contrastNote: '5.1:1 with #FFFFFF (AA)',
      },
      {
        name: 'Cobalt Deep',
        token: '--color-sapphire-hover',
        hex: '#1D4ED8',
        usage: 'Primary button hover states, editorial kickers & links on light canvases',
        contrastNote: '6.7:1 with #FFFFFF / #F5F7FA (AA)',
      },
      {
        name: 'Electric Azure',
        token: '--color-azure',
        hex: '#3B82F6',
        usage: 'Hero stat figures, active track borders, focus rings on pure black',
        contrastNote: '5.8:1 on #000000 (AA)',
      },
      {
        name: 'Sky Mist',
        token: '--color-glacier',
        hex: '#93C5FD',
        usage: 'Eyebrow labels, soft dark-mode highlights, secondary button outlines',
        contrastNote: '11.4:1 on #000000 (AAA)',
      },
    ],
  },
  {
    title: 'Light Editorial Surfaces & Ink',
    description: 'High-contrast cool alabaster canvas designed for extended biographical and press reading.',
    tokens: [
      {
        name: 'Cool Porcelain',
        token: '--color-porcelain',
        hex: '#F5F7FA',
        usage: 'Executive profile, initiatives, press dispatches, modal background',
        contrastNote: '17.6:1 with #0C111B',
        darkText: true,
      },
      {
        name: 'Pure White',
        token: '--color-white',
        hex: '#FFFFFF',
        usage: 'Editorial cards, credential ledger, press brief surfaces',
        contrastNote: '18.9:1 with #0C111B',
        darkText: true,
      },
      {
        name: 'Editorial Ink',
        token: '--color-ink',
        hex: '#0C111B',
        usage: 'Primary body prose and display headings on light backgrounds',
        contrastNote: '17.6:1 on #F5F7FA',
      },
    ],
  },
];

const TYPE_SPECIMENS = [
  {
    role: 'Hero Display (H1)',
    family: 'Rowdies · 700',
    size: 'clamp(2.75rem, 5.2vw, 4.5rem) / 1.04',
    tracking: '-0.015em',
    sample: 'Damilare Orimoloye',
    className: 'font-display text-4xl font-bold leading-[1.04] tracking-[-0.015em] sm:text-5xl',
  },
  {
    role: 'Section Heading (H2)',
    family: 'Rowdies · 400',
    size: '30px – 42px / 1.1',
    tracking: '-0.015em',
    sample: 'Leadership Grounded in Service & Youth Development',
    className: 'font-display text-2xl font-normal leading-[1.1] tracking-[-0.015em] sm:text-3xl',
  },
  {
    role: 'Card Heading (H3)',
    family: 'Rowdies · 400',
    size: '20px – 24px / 1.25',
    tracking: '-0.015em',
    sample: 'Ojo LGA Grassroots Youth Stakeholders Engagement',
    className: 'font-display text-xl font-normal leading-snug tracking-[-0.015em]',
  },
  {
    role: 'Hero Subtext',
    family: 'DM Sans · 500',
    size: '16px mobile · 18px desktop / 1.6',
    tracking: '0em',
    sample:
      'Empowering Lagos Youths. Driving Grassroots Action Across Every Ward. Uniting young leaders across all five divisions through sports development, enterprise opportunities, and peaceful civic participation.',
    className: 'font-sans text-[16px] font-medium leading-relaxed sm:text-[18px]',
  },
  {
    role: 'Body Copy',
    family: 'DM Sans · 400',
    size: '15px – 16px / 1.7',
    tracking: '0em',
    sample:
      'Building a structured, accountable youth movement across all 20 Local Government Areas and 37 LCDAs in Lagos State.',
    className: 'font-sans text-[15px] leading-[1.7] text-[#0C111B]/80',
  },
  {
    role: 'Eyebrow & Metadata',
    family: 'DM Sans · 500 · tabular-nums',
    size: '12px / 1.4',
    tracking: '0.14em (eyebrow)',
    sample: 'OFFICIAL DIGITAL HUB · APC LAGOS STATE YOUTH LEADER',
    className: 'font-sans text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase',
  },
];

const SPACING_TOKENS = [
  { label: 'Container Max Width', value: '1280px (max-w-7xl)', detail: '24px–32px horizontal gutters' },
  { label: 'Section Rhythm', value: '80px – 112px (py-20 lg:py-28)', detail: 'Alternating Black / Porcelain cadence' },
  { label: 'Card Padding', value: '24px – 32px (p-6 sm:p-8)', detail: 'Outer padding ≥ inner child gap' },
  { label: 'Outer Radius', value: '12px (rounded-xl)', detail: 'Cards, modals, hero portrait frame' },
  { label: 'Inner Control Radius', value: '8px (rounded-lg)', detail: 'Buttons, inputs, nested callouts' },
  { label: 'Motion Budget', value: '≤ 200ms hover · 450ms entrance', detail: 'cubic-bezier(0.16, 1, 0.3, 1)' },
];

export function DesignSystemPage({ onBack }: DesignSystemPageProps) {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [demoTab, setDemoTab] = useState<'All Updates' | 'LGA Tours' | 'Official Statements'>(
    'All Updates'
  );
  const [demoTrackSelected, setDemoTrackSelected] = useState(true);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      window.setTimeout(() => setCopiedValue(null), 1800);
    } catch {
      setCopiedValue(null);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Minimal Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to Damilare Orimoloye landing page"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[#3B82F6]/50 bg-[#0B0E14] font-display text-sm font-normal text-[#A9C8F0] transition-colors hover:border-[#A9C8F0] hover:text-white"
            >
              DO
            </button>
            <span className="text-xs font-medium tracking-[0.12em] text-[#A9C8F0] uppercase">
              Design System · Tokens &amp; Components
            </span>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Landing Page</span>
          </button>
        </div>
      </header>

      {/* Dark Hero Header */}
      <section className="border-b border-white/10 bg-black py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#A9C8F0] uppercase">
            Foundations · Executive Civic Identity
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-[-0.015em] text-white sm:text-5xl">
            Design System &amp; Token Specification
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#CBD5E1]">
            Single source of truth for color tokens, typography scale, layout geometry, and
            interactive components powering the digital hub for Mr. Damilare Orimoloye. Click any
            color swatch to copy its hex value.
          </p>
        </div>
      </section>

      {/* 1. Color Palette & Tokens */}
      <section className="bg-[#F5F7FA] py-16 text-[#0C111B] sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">
              01 · Color Architecture
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.015em] text-[#0C111B]">
              Color Tokens &amp; Contrast Roles
            </h2>
          </div>

          <div className="mt-10 space-y-12">
            {COLOR_GROUPS.map((group) => (
              <div key={group.title}>
                <div className="border-b border-[#0C111B]/10 pb-3">
                  <h3 className="font-display text-lg font-normal text-[#0C111B]">{group.title}</h3>
                  <p className="mt-1 text-sm text-[#0C111B]/65">{group.description}</p>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.tokens.map((item) => {
                    const isCopied = copiedValue === item.hex;
                    return (
                      <div
                        key={item.token}
                        className="overflow-hidden rounded-xl border border-[#0C111B]/10 bg-white"
                      >
                        <button
                          type="button"
                          onClick={() => handleCopy(item.hex)}
                          className="group relative flex h-28 w-full items-end justify-between p-4 text-left transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                          style={{ backgroundColor: item.hex }}
                        >
                          <span
                            className={`font-mono text-xs font-semibold tabular-nums ${
                              item.darkText ? 'text-[#0C111B]' : 'text-white'
                            }`}
                          >
                            {item.hex}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium ${
                              item.darkText
                                ? 'bg-[#0C111B]/10 text-[#0C111B]'
                                : 'bg-white/15 text-white'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3 w-3" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </span>
                        </button>

                        <div className="p-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-display text-base font-normal text-[#0C111B]">
                              {item.name}
                            </p>
                            <code className="font-mono text-[11px] text-[#1D4ED8]">
                              {item.token}
                            </code>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#0C111B]/72">
                            {item.usage}
                          </p>
                          <p className="mt-2.5 border-t border-[#0C111B]/8 pt-2 font-mono text-[11px] text-[#0C111B]/55 tabular-nums">
                            Contrast: {item.contrastNote}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Typography Scale */}
      <section className="border-t border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#A9C8F0] uppercase">
              02 · Typography System
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.015em] text-white">
              Rowdies Display &amp; DM Sans Body
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              Sculptural geometric authority in Rowdies for all headlines paired with DM Sans for
              high-legibility editorial copy and tabular numeric precision.
            </p>
          </div>

          <div className="mt-10 divide-y divide-white/10 rounded-xl border border-white/12 bg-[#0B0E14]">
            {TYPE_SPECIMENS.map((spec) => (
              <div
                key={spec.role}
                className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-12 lg:items-center lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <p className="text-sm font-medium text-white">{spec.role}</p>
                  <p className="mt-1 font-mono text-xs text-[#A9C8F0]">{spec.family}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#94A3B8] tabular-nums">
                    {spec.size} · tracking {spec.tracking}
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <div className="rounded-lg bg-[#F5F7FA] p-5 text-[#0C111B]">
                    <p className={spec.className}>{spec.sample}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Layout, Spacing & Interactive Components */}
      <section className="bg-[#F5F7FA] py-16 text-[#0C111B] sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Spacing & Radius Ledger */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">
                03 · Geometry &amp; Motion
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.015em] text-[#0C111B]">
                Spacing, Radius &amp; Rhythm
              </h2>
              <dl className="mt-6 divide-y divide-[#0C111B]/10 rounded-xl border border-[#0C111B]/10 bg-white px-6 py-2">
                {SPACING_TOKENS.map((token) => (
                  <div key={token.label} className="py-4">
                    <dt className="text-xs font-medium text-[#1D4ED8]">{token.label}</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#0C111B] tabular-nums">
                      {token.value}
                    </dd>
                    <dd className="mt-0.5 text-xs text-[#0C111B]/65">{token.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Live Component Specimens */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">
                04 · Component Specimens
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.015em] text-[#0C111B]">
                Interactive Controls &amp; Surfaces
              </h2>

              <div className="mt-6 space-y-6">
                {/* Dark Surface Button & Track Specimen */}
                <div className="rounded-xl border border-[#3B82F6]/30 bg-black p-6 text-white">
                  <p className="text-xs font-medium text-[#A9C8F0]">Buttons &amp; Controls on Black</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <span>Primary Action</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#A9C8F0]/45 px-5 py-3 text-sm font-medium text-[#A9C8F0] transition-colors hover:bg-[#2563EB]/20"
                    >
                      Secondary Outlined
                    </button>
                    <button
                      type="button"
                      aria-pressed={demoTrackSelected}
                      onClick={() => setDemoTrackSelected((v) => !v)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-xs font-medium transition-colors ${
                        demoTrackSelected
                          ? 'border-[#3B82F6] bg-[#2563EB]/30 text-[#D6E6FA]'
                          : 'border-white/15 bg-[#0B0E14] text-[#CBD5E1]'
                      }`}
                    >
                      <span>Selectable Track Toggle</span>
                      <Check
                        className={`h-3.5 w-3.5 ${
                          demoTrackSelected ? 'opacity-100' : 'opacity-25'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Light Surface Tabs & Metadata Specimen */}
                <div className="rounded-xl border border-[#0C111B]/10 bg-white p-6">
                  <p className="text-xs font-medium text-[#1D4ED8]">
                    Segmented Filter Control &amp; Unboxed Metadata
                  </p>
                  <div className="mt-4 inline-flex flex-wrap gap-1 rounded-lg border border-[#0C111B]/10 bg-[#F5F7FA] p-1">
                    {(['All Updates', 'LGA Tours', 'Official Statements'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setDemoTab(tab)}
                        className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                          demoTab === tab
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#0C111B]/70 hover:text-[#0C111B]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-[#0C111B]/10 pt-4">
                    <p className="text-xs text-[#0C111B]/60">
                      <span className="font-medium text-[#1D4ED8]">{demoTab}</span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span>October 18, 2026</span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span>3 min brief</span>
                    </p>
                    <p className="mt-2 font-display text-lg font-normal text-[#0C111B]">
                      Clean editorial metadata uses quiet inline typography with middot separators—no pill clutter.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
