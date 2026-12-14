import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Download, Layers, Menu, X } from 'lucide-react';
import { BriefModal } from './components/BriefModal';
import { DesignSystemPage } from './components/DesignSystemPage';
import { LgaMobilizationHub } from './components/LgaMobilizationHub';
import {
  CREDENTIAL_LEDGER,
  HERO_PORTRAIT_URL,
  PRESS_BRIEFS,
  PRESS_CATEGORIES,
  TRACK_RECORD_PILLARS,
  type InterestTrack,
  type PressBrief,
  type PressCategory,
} from './data/content';
import { buildStandaloneHtmlPrototype } from './utils/exportStandaloneHtml';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

type PageView = 'home' | 'design-system';

export default function App() {
  const [view, setView] = useState<PageView>(() =>
    window.location.hash === '#design-system' ? 'design-system' : 'home'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<PressCategory>('All Updates');
  const [activeBrief, setActiveBrief] = useState<PressBrief | null>(null);
  const [preselectedTrack, setPreselectedTrack] = useState<InterestTrack | null>(null);
  const [formFocusTrigger, setFormFocusTrigger] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [failedBriefImages, setFailedBriefImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#design-system') {
        setView('design-system');
      } else if (view === 'design-system') {
        setView('home');
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [view]);

  const openDesignSystem = () => {
    setMobileMenuOpen(false);
    setView('design-system');
    window.history.pushState(null, '', '#design-system');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDesignSystem = () => {
    setView('home');
    window.history.pushState(null, '', '#top');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'design-system') {
    return <DesignSystemPage onBack={closeDesignSystem} />;
  }

  const filteredBriefs =
    activeCategory === 'All Updates'
      ? PRESS_BRIEFS
      : PRESS_BRIEFS.filter((item) => item.category === activeCategory);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJoinNetworkClick = (track?: InterestTrack) => {
    if (track) {
      setPreselectedTrack(track);
    }
    setActiveBrief(null);
    setFormFocusTrigger((n) => n + 1);
    scrollToSection('lga-hub');
  };

  const handleExploreTours = () => {
    setActiveCategory('LGA Tours');
    scrollToSection('press');
  };

  const handleNavigatePress = () => {
    setActiveCategory('All Updates');
    scrollToSection('press');
  };

  const handleDownloadStandaloneHtml = () => {
    const html = buildStandaloneHtmlPrototype();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'damilare-orimoloye-apc-lagos-youth.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F5F7FA] text-[#0C111B]">
      {/* Framed Rounded Black Hero Rectangle with 4px margin on all sides (Navbar integrated) */}
      <div className="bg-[#F5F7FA] p-1">
        <section className="relative overflow-hidden rounded-2xl bg-black text-white">
          {/* 1. Integrated Navbar — Top-Left 3-Sided Pill Cutout Logo + Uppercase Nav Links + Primary CTA */}
          <header className="relative z-40">
            <div className="flex items-stretch justify-between gap-4 pr-6 lg:pr-8">
              {/* Top-Left 3-Sided Pill Cutout filled with page background (#F5F7FA) */}
              <div className="relative flex items-center bg-[#F5F7FA] pt-2 pr-7 pb-3.5 pl-4 rounded-br-[34px] shrink-0">
                <a
                  href="#top"
                  aria-label="Damilare Orimoloye Home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('top');
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black font-display text-sm font-normal tracking-tight text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
                >
                  DO
                </a>

                {/* Concave Fillet: Top-Right transition into Black Hero */}
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  className="pointer-events-none absolute top-0 left-full block h-5 w-5 text-[#F5F7FA]"
                >
                  <path d="M0 0 H20 A20 20 0 0 0 0 20 Z" fill="currentColor" />
                </svg>

                {/* Concave Fillet: Bottom-Left transition into Black Hero */}
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  className="pointer-events-none absolute top-full left-0 block h-5 w-5 text-[#F5F7FA]"
                >
                  <path d="M0 0 H20 A20 20 0 0 0 0 20 Z" fill="currentColor" />
                </svg>
              </div>

              {/* Right Nav Container aligned with Hero Content Max Width */}
              <div className="flex flex-1 items-center justify-end gap-8 py-4 md:justify-between md:pl-8 lg:pl-14">
                {/* Zone 2: Clean Single-Line ALL-CAPS Navigation Links */}
                <nav
                  aria-label="Primary navigation"
                  className="hidden items-center gap-7 text-xs font-medium tracking-[0.09em] text-[#E2E8F0]/85 uppercase md:flex"
                >
                  <a
                    href="#profile"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('profile');
                    }}
                    className="border-b border-transparent py-1 transition-colors hover:border-[#3B7DD8] hover:text-[#A9C8F0] whitespace-nowrap shrink-0"
                  >
                    Vision &amp; Profile
                  </a>
                  <a
                    href="#initiatives"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('initiatives');
                    }}
                    className="border-b border-transparent py-1 transition-colors hover:border-[#3B7DD8] hover:text-[#A9C8F0] whitespace-nowrap shrink-0"
                  >
                    Initiatives
                  </a>
                  <a
                    href="#press"
                    onClick={(e) => {
                      e.preventDefault();
                      handleExploreTours();
                    }}
                    className="border-b border-transparent py-1 transition-colors hover:border-[#3B7DD8] hover:text-[#A9C8F0] whitespace-nowrap shrink-0"
                  >
                    Grassroots Tours
                  </a>
                  <a
                    href="#press"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePress();
                    }}
                    className="border-b border-transparent py-1 transition-colors hover:border-[#3B7DD8] hover:text-[#A9C8F0] whitespace-nowrap shrink-0"
                  >
                    Press
                  </a>
                </nav>

                {/* Zone 3: Primary CTA + Mobile Trigger */}
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleJoinNetworkClick()}
                    className="hidden rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD] whitespace-nowrap shrink-0 sm:inline-flex"
                  >
                    Join LGA Network
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen((open) => !open)}
                    aria-expanded={mobileMenuOpen}
                    aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#A9C8F0]/25 text-[#A9C8F0] transition-colors hover:bg-[#0B0E14] md:hidden"
                  >
                    {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Drawer */}
            {mobileMenuOpen && (
              <div className="border-t border-white/10 bg-black px-6 py-5 md:hidden">
                <nav className="flex flex-col gap-1 text-xs font-medium tracking-[0.09em] text-[#E2E8F0] uppercase">
                  <button
                    type="button"
                    onClick={() => scrollToSection('profile')}
                    className="rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[#0B0E14] hover:text-[#A9C8F0]"
                  >
                    Vision &amp; Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('initiatives')}
                    className="rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[#0B0E14] hover:text-[#A9C8F0]"
                  >
                    Initiatives
                  </button>
                  <button
                    type="button"
                    onClick={handleExploreTours}
                    className="rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[#0B0E14] hover:text-[#A9C8F0]"
                  >
                    Grassroots Tours
                  </button>
                  <button
                    type="button"
                    onClick={handleNavigatePress}
                    className="rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[#0B0E14] hover:text-[#A9C8F0]"
                  >
                    Press
                  </button>
                  <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4 normal-case tracking-normal">
                    <button
                      type="button"
                      onClick={() => handleJoinNetworkClick()}
                      className="w-full rounded-lg bg-[#2563EB] px-4 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      Join LGA Network
                    </button>
                    <button
                      type="button"
                      onClick={openDesignSystem}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#A9C8F0]/25 px-4 py-2.5 text-xs font-medium text-[#A9C8F0] transition-colors hover:bg-[#0B0E14]"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Design System</span>
                    </button>
                  </div>
                </nav>
              </div>
            )}
          </header>

          {/* 2. Executive Hero Content (moved up 20px) */}
          <div className="mx-auto max-w-7xl px-6 pt-[16px] pb-14 sm:pt-[40px] sm:pb-20 lg:px-8 lg:pt-[56px] lg:pb-24">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Asymmetric Narrative Column */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="lg:col-span-7"
              >
                <p className="text-xs font-medium tracking-[0.14em] text-[#A9C8F0] uppercase">
                  Official Digital Hub · APC Lagos State Youth Leader
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.75rem,5.2vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.015em] text-white text-balance">
                  Damilare Orimoloye
                </h1>

                <p className="mt-6 max-w-xl text-[16px] leading-relaxed font-medium text-[#E2E8F0] sm:text-[18px]">
                  Empowering Lagos Youths. Driving Grassroots Action Across Every Ward. Uniting
                  young leaders across all five divisions through sports development, enterprise
                  opportunities, and peaceful civic participation.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleJoinNetworkClick()}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD] whitespace-nowrap shrink-0"
                  >
                    <span>Register Your LGA / Ward</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleExploreTours}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#60A5FA]/55 px-6 py-3.5 text-sm font-medium text-[#BFDBFE] transition-colors hover:bg-[#2563EB]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD] whitespace-nowrap shrink-0"
                  >
                    <span>Explore Recent Tours</span>
                  </button>
                </div>

                {/* Quiet Editorial Reach Baseline — Vivid Blue Numbers + Pure White Descriptions */}
                <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-7">
                  <div>
                    <p className="font-display text-2xl font-normal text-[#3B82F6] tabular-nums sm:text-3xl">
                      20
                    </p>
                    <p className="mt-1 text-xs font-medium text-white">Local Government Areas</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-normal text-[#3B82F6] tabular-nums sm:text-3xl">
                      37
                    </p>
                    <p className="mt-1 text-xs font-medium text-white">Local Council Dev. Areas</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-normal text-[#3B82F6] tabular-nums sm:text-3xl">
                      245
                    </p>
                    <p className="mt-1 text-xs font-medium text-white">Organized Youth Wards</p>
                  </div>
                </div>
              </motion.div>

              {/* Right Editorial Portrait Column */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
                className="relative lg:col-span-5"
              >
                <div className="relative mx-auto max-w-md overflow-hidden rounded-xl bg-black lg:max-w-none">
                  {!portraitFailed ? (
                    <img
                      src={HERO_PORTRAIT_URL}
                      alt="Official executive portrait of Mr. Damilare Orimoloye, APC Lagos State Youth Leader"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-gradient-to-b from-[#0B0E14] to-black p-8 text-center">
                      <span className="font-display text-5xl font-bold text-[#A9C8F0]/40">
                        DO
                      </span>
                      <p className="mt-3 text-sm font-medium text-[#D6E6FA]">
                        Mr. Damilare Orimoloye
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">APC Lagos State Youth Leader</p>
                    </div>
                  )}

                  {/* Smooth Edge Gradients seamlessly melting portrait into pure black */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-transparent to-black/60"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-transparent"
                  />

                  {/* Subtle Floating Credential Card */}
                  <div className="absolute inset-x-4 bottom-4 rounded-lg border border-[#3B82F6]/35 bg-[#0B0E14]/92 px-5 py-4 backdrop-blur-md">
                    <p className="text-xs font-semibold tracking-[0.02em] text-[#A9C8F0]">
                      20 LGAs · 37 LCDAs · Unified Youth Mobilization
                    </p>
                    <p className="mt-1 text-xs text-[#CBD5E1]">
                      Mr. Damilare Orimoloye · Office of the APC Lagos State Youth Leader
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      <main>
        {/* 3. Executive Profile & Strategic Initiatives */}
        <section
          id="profile"
          className="scroll-mt-20 bg-[#F5F7FA] py-20 text-[#0C111B] sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
              {/* Editorial Narrative */}
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">
                  Executive Profile · Track Record
                </p>
                <h2 className="mt-4 font-display text-3xl font-normal leading-[1.12] tracking-[-0.015em] text-[#0C111B] text-balance sm:text-4xl lg:text-[40px]">
                  Leadership Grounded in Service &amp; Youth Development
                </h2>

                <div className="mt-7 space-y-5 text-[15px] leading-[1.7] text-[#0C111B]/80 sm:text-base">
                  <p>
                    Mr. Damilare Orimoloye brings a grounded blend of behavioral scholarship,
                    executive governance experience, and grassroots credibility to his role as the
                    Youth Leader of the All Progressives Congress (APC), Lagos State. Holding both a{' '}
                    <strong className="font-semibold text-[#0C111B]">
                      B.Sc. and M.Sc. in Psychology
                    </strong>
                    , he approaches youth mobilization with structured listening, conflict
                    resolution, and a clear understanding of what motivates young Lagosians to
                    participate constructively in public life.
                  </p>
                  <p>
                    Before assuming statewide party youth leadership, he served as{' '}
                    <strong className="font-semibold text-[#0C111B]">
                      Senior Special Assistant to the Lagos State Governor on Grassroots Sports
                      Development
                    </strong>
                    . In that capacity, he helped unlock community athletic platforms that channel
                    youth energy into discipline, mentorship, and tangible socioeconomic
                    opportunity—a proven delivery model he now scales across every ward and local
                    council in Lagos State.
                  </p>
                </div>
              </div>

              {/* Clean Executive Credential Ledger */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#0C111B]/10 bg-white p-6 sm:p-8">
                  <h3 className="font-display text-lg font-normal text-[#0C111B]">
                    Public Service &amp; Academic Credentials
                  </h3>
                  <dl className="mt-5 divide-y divide-[#0C111B]/10">
                    {CREDENTIAL_LEDGER.map((item) => (
                      <div key={item.label} className="py-4 first:pt-2 last:pb-0">
                        <dt className="text-xs font-medium text-[#1D4ED8]">{item.label}</dt>
                        <dd className="mt-1 font-display text-base font-normal text-[#0C111B] tabular-nums">
                          {item.value}
                        </dd>
                        <dd className="mt-0.5 text-xs leading-relaxed text-[#0C111B]/65">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Strategic Initiatives & 3 Track Record Pillar Cards */}
            <div id="initiatives" className="mt-16 scroll-mt-24 border-t border-[#0C111B]/10 pt-14">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">
                    Core Initiatives · Statewide Mandate
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-normal tracking-[-0.015em] text-[#0C111B] sm:text-3xl">
                    Three Pillars Driving Lagos Youth Impact
                  </h3>
                </div>
                <p className="max-w-md text-sm text-[#0C111B]/70">
                  Actionable programs structured for measurable ward-level delivery across all five
                  IBILE divisions.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {TRACK_RECORD_PILLARS.map((pillar) => (
                  <article
                    key={pillar.index}
                    className="flex flex-col justify-between rounded-xl border border-[#0C111B]/10 bg-white p-7 transition-colors hover:border-[#2563EB]/50"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#0C111B]/8 pb-4">
                        <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                          {pillar.index}
                        </span>
                        <span className="text-xs font-medium text-[#1D4ED8]">
                          {pillar.subtitle}
                        </span>
                      </div>
                      <h4 className="mt-5 font-display text-2xl font-normal leading-snug tracking-[-0.015em] text-[#0C111B]">
                        {pillar.metric}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#0C111B]/75">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Interactive Tier 2 Showcase: Lagos Youth Mobilization & Town Hall RSVP */}
        <LgaMobilizationHub
          preselectedTrack={preselectedTrack}
          focusTrigger={formFocusTrigger}
        />

        {/* 5. Recent Field Engagements & Press Highlights */}
        <section
          id="press"
          className="scroll-mt-20 bg-[#F5F7FA] py-20 text-[#0C111B] sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">
                  Field Dispatches · Press Office
                </p>
                <h2 className="mt-3 font-display text-3xl font-normal leading-tight tracking-[-0.015em] text-[#0C111B] text-balance sm:text-4xl">
                  On the Ground: News &amp; Stakeholder Tours
                </h2>
              </div>

              {/* Interactive Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter press updates by category"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-[#0C111B]/10 bg-white p-1"
              >
                {PRESS_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        isActive
                          ? 'bg-[#2563EB] text-white'
                          : 'text-[#0C111B]/70 hover:bg-[#F5F7FA] hover:text-[#0C111B]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editorial Brief Cards */}
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
              {filteredBriefs.map((brief) => (
                <article
                  key={brief.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#0C111B]/10 bg-white transition-colors hover:border-[#2563EB]/55"
                >
                  <button
                    type="button"
                    onClick={() => setActiveBrief(brief)}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-black text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {!failedBriefImages[brief.id] ? (
                      <img
                        src={brief.image}
                        alt={brief.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedBriefImages((prev) => ({ ...prev, [brief.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-end bg-gradient-to-br from-black via-[#0B0E14] to-[#1D4ED8]/70 p-5">
                        <span className="font-display text-sm font-normal text-[#A9C8F0]">
                          {brief.category}
                        </span>
                      </div>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#0C111B]/60">
                        <span className="font-medium text-[#1D4ED8]">{brief.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{brief.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{brief.readTime}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-normal leading-snug tracking-[-0.015em] text-[#0C111B] text-balance">
                        {brief.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#0C111B]/75">
                        {brief.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#0C111B]/8 pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveBrief(brief)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap"
                      >
                        <span>Read Brief</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 6. Executive Footer — Includes 20 LGAs Hub & Design System Links */}
      <footer className="border-t border-white/10 bg-black text-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
            {/* Official Sign-Off */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-[#3B82F6]/50 bg-[#0B0E14] font-display text-sm font-normal text-[#A9C8F0]"
                >
                  DO
                </span>
                <div>
                  <p className="font-display text-base font-normal tracking-[0.01em] text-white">
                    DAMILARE ORIMOLOYE
                  </p>
                  <p className="text-xs text-[#A9C8F0]/85">APC Lagos State Youth Leader</p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                Office of the Youth Leader, All Progressives Congress (APC), Lagos State
                Secretariat, Acme Road, Ogba, Ikeja, Lagos State.
              </p>
            </div>

            {/* Quick Navigation (includes 20 LGAs Hub & Design System) */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-normal text-[#A9C8F0]">Quick Navigation</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('profile')}
                    className="transition-colors hover:text-[#A9C8F0]"
                  >
                    Vision &amp; Profile
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('initiatives')}
                    className="transition-colors hover:text-[#A9C8F0]"
                  >
                    Initiatives
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('lga-hub')}
                    className="transition-colors hover:text-[#A9C8F0]"
                  >
                    20 LGAs Hub
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleExploreTours}
                    className="transition-colors hover:text-[#A9C8F0]"
                  >
                    Grassroots Tours
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleNavigatePress}
                    className="transition-colors hover:text-[#A9C8F0]"
                  >
                    Press Briefs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openDesignSystem}
                    className="transition-colors hover:text-[#A9C8F0]"
                  >
                    Design System
                  </button>
                </li>
              </ul>
            </div>

            {/* Official Channels & Prototype Tools */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-normal text-[#A9C8F0]">
                Official Digital Channels
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#A9C8F0]"
                  >
                    <span>X (Twitter) · @APCLagosYouth</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#3B82F6]" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#A9C8F0]"
                  >
                    <span>Instagram · @DamilareOrimoloye</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#3B82F6]" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#A9C8F0]"
                  >
                    <span>Facebook · APC Lagos Youth Wing</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#3B82F6]" />
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={openDesignSystem}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Design System</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadStandaloneHtml}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#3B82F6]/45 bg-[#0B0E14] px-4 py-2 text-xs font-medium text-[#D6E6FA] transition-colors hover:border-[#A9C8F0] hover:text-white whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export HTML</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Office of the APC Lagos State Youth Leader. All rights reserved.</p>
            <p className="font-medium text-[#A9C8F0]/90">
              Custom-Coded Concept Preview · Prepared by Oreoluwa Bamidele
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Editorial Read Brief Modal */}
      <BriefModal
        brief={activeBrief}
        onClose={() => setActiveBrief(null)}
        onSelectTrack={(track) => handleJoinNetworkClick(track)}
      />
    </div>
  );
}
