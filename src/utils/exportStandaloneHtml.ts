import {
  CREDENTIAL_LEDGER,
  INTEREST_TRACKS,
  LAGOS_LGAS,
  PRESS_BRIEFS,
  TRACK_RECORD_PILLARS,
} from '../data/content';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates a complete, clean, ready-to-deploy single-file HTML5 prototype
 * using Tailwind CSS CDN, Google Fonts Rowdies & DM Sans, and vanilla JavaScript —
 * styled in Pure Black and Civic Sapphire (#1E56A0).
 */
export function buildStandaloneHtmlPrototype(): string {
  const lgaOptions = LAGOS_LGAS.map(
    (item) =>
      `                <option value="${escapeHtml(item.name)}" data-division="${escapeHtml(item.division)}">${escapeHtml(item.name)} (${escapeHtml(item.division)} Division)</option>`
  ).join('\n');

  const trackButtons = INTEREST_TRACKS.map(
    (track, i) => `                <button type="button" data-track="${escapeHtml(track)}" aria-pressed="${i === 0 ? 'true' : 'false'}" class="track-btn flex items-center justify-between rounded-lg border px-4 py-3 text-left text-xs font-medium transition-colors ${
      i === 0
        ? 'border-[#3B82F6] bg-[#2563EB]/30 text-[#D6E6FA]'
        : 'border-white/15 bg-black/75 text-[#CBD5E1] hover:border-[#A9C8F0]/40'
    }"><span>${escapeHtml(track)}</span><span class="track-check ml-2 inline-block text-[11px]">${i === 0 ? '✓' : ''}</span></button>`
  ).join('\n');

  const ledgerRows = CREDENTIAL_LEDGER.map(
    (row) => `            <div class="border-t border-[#0C111B]/12 py-4">
              <dt class="text-xs font-medium text-[#1D4ED8]">${escapeHtml(row.label)}</dt>
              <dd class="mt-1 font-display text-base font-normal text-[#0C111B]">${escapeHtml(row.value)}</dd>
              <dd class="mt-0.5 text-xs text-[#0C111B]/65">${escapeHtml(row.detail)}</dd>
            </div>`
  ).join('\n');

  const pillarCards = TRACK_RECORD_PILLARS.map(
    (pillar) => `          <article class="rounded-xl border border-[#0C111B]/10 bg-white p-7">
            <span class="font-mono text-xs font-semibold text-[#2563EB]">${escapeHtml(pillar.index)}</span>
            <h3 class="mt-4 font-display text-2xl font-normal tracking-[-0.015em] text-[#0C111B]">${escapeHtml(pillar.metric)}</h3>
            <p class="mt-1 text-xs font-medium text-[#1D4ED8]">${escapeHtml(pillar.subtitle)}</p>
            <p class="mt-4 text-sm leading-relaxed text-[#0C111B]/75">${escapeHtml(pillar.description)}</p>
          </article>`
  ).join('\n');

  const serializedBriefs = JSON.stringify(
    PRESS_BRIEFS.map((b) => ({
      id: b.id,
      title: b.title,
      category: b.category,
      date: b.date,
      location: b.location,
      readTime: b.readTime,
      excerpt: b.excerpt,
      leadQuote: b.leadQuote,
      paragraphs: b.paragraphs,
      keyResolutions: b.keyResolutions,
      linkedTrack: b.linkedTrack,
    }))
  ).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Damilare Orimoloye — APC Lagos State Youth Leader</title>
  <meta name="description" content="Official digital hub for Mr. Damilare Orimoloye, Youth Leader of the All Progressives Congress (APC), Lagos State." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Rowdies:wght@300;400;700&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            display: ['Rowdies', 'DM Sans', 'sans-serif'],
            sans: ['DM Sans', 'system-ui', 'sans-serif'],
          },
          colors: {
            midnight: '#000000',
            surface: '#0B0E14',
            porcelain: '#F5F7FA',
            sapphire: '#2563EB',
            azure: '#3B82F6',
            glacier: '#A9C8F0',
            admiral: '#1D4ED8',
            ink: '#0C111B',
          }
        }
      }
    };
  </script>
  <style>
    h1, h2, h3, h4 { font-family: 'Rowdies', 'DM Sans', sans-serif; font-weight: 400; letter-spacing: -0.015em; }
    body { font-family: 'DM Sans', system-ui, sans-serif; }
  </style>
</head>
<body class="bg-[#F5F7FA] text-[#0C111B] antialiased">
  <!-- Framed Rounded Black Hero Rectangle with 4px margin on all sides (Navbar integrated) -->
  <div class="bg-[#F5F7FA] p-1">
    <section id="top" class="relative overflow-hidden rounded-2xl bg-black text-white">
      <!-- 1. Integrated Navbar with Top-Left 3-Sided Pill Cutout -->
      <header class="relative z-40">
        <div class="flex items-stretch justify-between gap-4 pr-6 lg:pr-8">
          <div class="relative flex items-center bg-[#F5F7FA] pt-2 pr-7 pb-3.5 pl-4 rounded-br-[34px] shrink-0">
            <a href="#top" aria-label="Damilare Orimoloye Home" class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black font-display text-sm font-normal text-white transition-colors hover:bg-[#2563EB] shrink-0">
              DO
            </a>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" class="pointer-events-none absolute top-0 left-full block h-5 w-5 text-[#F5F7FA]"><path d="M0 0 H20 A20 20 0 0 0 0 20 Z" fill="currentColor" /></svg>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" class="pointer-events-none absolute top-full left-0 block h-5 w-5 text-[#F5F7FA]"><path d="M0 0 H20 A20 20 0 0 0 0 20 Z" fill="currentColor" /></svg>
          </div>
          <div class="flex flex-1 items-center justify-end gap-8 py-4 md:justify-between md:pl-8 lg:pl-14">
            <nav class="hidden items-center gap-7 text-xs font-medium tracking-[0.09em] text-[#E2E8F0]/85 uppercase md:flex">
              <a href="#profile" class="whitespace-nowrap transition-colors hover:text-[#A9C8F0]">Vision &amp; Profile</a>
              <a href="#initiatives" class="whitespace-nowrap transition-colors hover:text-[#A9C8F0]">Initiatives</a>
              <a href="#press" class="whitespace-nowrap transition-colors hover:text-[#A9C8F0]">Grassroots Tours</a>
              <a href="#press" class="whitespace-nowrap transition-colors hover:text-[#A9C8F0]">Press</a>
            </nav>
            <div class="flex items-center gap-3 shrink-0">
              <a href="#lga-hub" class="hidden rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap sm:inline-flex">Join LGA Network</a>
              <button id="mobile-menu-btn" type="button" aria-label="Toggle menu" class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#A9C8F0]/25 text-[#A9C8F0] md:hidden">☰</button>
            </div>
          </div>
        </div>
        <div id="mobile-menu" class="hidden border-t border-white/10 bg-black px-6 py-4 md:hidden">
          <div class="flex flex-col gap-3 text-xs font-medium tracking-[0.09em] text-[#E2E8F0] uppercase">
            <a href="#profile" class="py-1.5 hover:text-[#A9C8F0]">Vision &amp; Profile</a>
            <a href="#initiatives" class="py-1.5 hover:text-[#A9C8F0]">Initiatives</a>
            <a href="#press" class="py-1.5 hover:text-[#A9C8F0]">Grassroots Tours</a>
            <a href="#press" class="py-1.5 hover:text-[#A9C8F0]">Press</a>
            <a href="#lga-hub" class="mt-2 inline-flex justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white normal-case tracking-normal">Join LGA Network</a>
          </div>
        </div>
      </header>

      <!-- 2. Executive Hero Content (moved up 20px) -->
      <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-[24px] pb-16 lg:grid-cols-12 lg:pt-[56px] lg:pb-24">
      <div class="lg:col-span-7">
        <p class="text-xs font-medium tracking-[0.14em] text-[#A9C8F0] uppercase">Official Digital Hub · APC Lagos State Youth Leader</p>
        <h1 class="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-[-0.015em] text-white sm:text-5xl lg:text-[68px]">
          Damilare Orimoloye
        </h1>
        <p class="mt-6 max-w-xl text-[16px] leading-relaxed font-medium text-[#E2E8F0] sm:text-[18px]">
          Empowering Lagos Youths. Driving Grassroots Action Across Every Ward. Uniting young leaders across all five divisions through sports development, enterprise opportunities, and peaceful civic participation.
        </p>
        <div class="mt-8 flex flex-wrap items-center gap-4">
          <a href="#lga-hub" class="rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap">Register Your LGA / Ward</a>
          <a href="#press" class="rounded-lg border border-[#A9C8F0]/45 px-6 py-3.5 text-sm font-medium text-[#D6E6FA] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap">Explore Recent Tours</a>
        </div>
        <div class="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-7">
          <div>
            <p class="font-display text-2xl font-normal text-[#3B82F6] sm:text-3xl">20</p>
            <p class="mt-1 text-xs font-medium text-white">Local Government Areas</p>
          </div>
          <div>
            <p class="font-display text-2xl font-normal text-[#3B82F6] sm:text-3xl">37</p>
            <p class="mt-1 text-xs font-medium text-white">Local Council Dev. Areas</p>
          </div>
          <div>
            <p class="font-display text-2xl font-normal text-[#3B82F6] sm:text-3xl">245</p>
            <p class="mt-1 text-xs font-medium text-white">Organized Youth Wards</p>
          </div>
        </div>
      </div>

      <div class="relative lg:col-span-5">
        <div class="relative overflow-hidden rounded-xl bg-black">
          <img
            src="https://res.cloudinary.com/driutxwdh/image/upload/v1797238378/damilare_primoloye_pnw03j.jpg"
            alt="Official executive portrait of Mr. Damilare Orimoloye, APC Lagos State Youth Leader"
            referrerpolicy="no-referrer"
            class="aspect-[3/4] w-full object-cover object-top"
          />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-transparent to-black/60"></div>
          <div class="absolute inset-x-4 bottom-4 rounded-lg border border-[#3B82F6]/35 bg-[#0B0E14]/95 p-4 backdrop-blur-md">
            <p class="text-xs font-semibold text-[#A9C8F0]">20 LGAs · 37 LCDAs · Unified Youth Mobilization</p>
            <p class="mt-1 text-xs text-[#CBD5E1]">Office of the APC Lagos State Youth Leader</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  </div>

  <!-- 3. Executive Profile & Initiatives -->
  <section id="profile" class="scroll-mt-20 bg-[#F5F7FA] py-20 text-[#0C111B] sm:py-24">
    <div class="mx-auto max-w-7xl px-6">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <p class="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">Executive Profile · Track Record</p>
          <h2 class="mt-4 font-display text-3xl font-normal leading-tight tracking-[-0.015em] text-[#0C111B] sm:text-4xl">
            Leadership Grounded in Service &amp; Youth Development
          </h2>
          <div class="mt-6 space-y-4 text-[15px] leading-relaxed text-[#0C111B]/80">
            <p>
              Mr. Damilare Orimoloye brings rare academic depth and proven public-sector delivery to the leadership of the All Progressives Congress (APC) Youth Wing in Lagos State. Trained as a Psychologist (B.Sc. &amp; M.Sc. in Psychology), his approach to youth mobilization centers on active listening, behavioral insight, and constructive community building.
            </p>
            <p>
              Prior to his current statewide mandate, he served as Senior Special Assistant to the Lagos State Governor on Grassroots Sports Development—championing structured community sports ecosystems that steered young talents toward discipline, opportunity, and statewide recognition.
            </p>
          </div>
        </div>
        <div class="lg:col-span-5">
          <dl class="border-b border-[#0C111B]/12">
${ledgerRows}
          </dl>
        </div>
      </div>

      <div id="initiatives" class="mt-16 scroll-mt-24 border-t border-[#0C111B]/10 pt-14">
        <p class="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">Core Initiatives · Statewide Mandate</p>
        <h3 class="mt-2 font-display text-2xl font-normal text-[#0C111B] sm:text-3xl">Three Pillars Driving Lagos Youth Impact</h3>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
${pillarCards}
        </div>
      </div>
    </div>
  </section>

  <!-- 4. Interactive Tier 2 Showcase: Lagos Youth Mobilization & Town Hall RSVP -->
  <section id="lga-hub" class="scroll-mt-20 bg-black py-20 text-white sm:py-24">
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <p class="text-xs font-medium tracking-[0.14em] text-[#A9C8F0] uppercase">20 LGAs Hub · Direct Constituency Desk</p>
        <h2 class="mt-4 font-display text-3xl font-normal leading-tight tracking-[-0.015em] text-white sm:text-4xl">
          Lagos Youth Mobilization &amp; Town Hall RSVP
        </h2>
        <p class="mt-5 text-[15px] leading-relaxed text-[#CBD5E1]">
          Connect directly with the Youth Leader’s office. Youths, student leaders, and ward coordinators across all 20 Lagos LGAs can register their ward, submit community proposals, or RSVP for upcoming stakeholder town halls.
        </p>
      </div>

      <div class="lg:col-span-7">
        <div class="rounded-xl border border-[#3B82F6]/30 bg-[#0B0E14] p-6 sm:p-8">
          <form id="lga-form" class="space-y-5" novalidate>
            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label for="f-name" class="block text-xs font-medium text-[#D6E6FA]">Full Name *</label>
                <input id="f-name" type="text" required placeholder="e.g. Adebayo Ogunleye" class="mt-2 w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]" />
              </div>
              <div>
                <label for="f-phone" class="block text-xs font-medium text-[#D6E6FA]">WhatsApp Phone Number *</label>
                <input id="f-phone" type="tel" required placeholder="e.g. 0803 123 4567" class="mt-2 w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]" />
              </div>
            </div>

            <div>
              <label for="f-lga" class="block text-xs font-medium text-[#D6E6FA]">Local Government Area (20 Lagos LGAs) *</label>
              <select id="f-lga" required class="mt-2 w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]">
                <option value="">Select your Lagos LGA...</option>
${lgaOptions}
              </select>
            </div>

            <div>
              <span class="block text-xs font-medium text-[#D6E6FA]">Interest Track *</span>
              <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
${trackButtons}
              </div>
            </div>

            <p id="form-error" class="hidden text-xs text-red-300"></p>

            <button type="submit" class="w-full rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] sm:w-auto">
              Register Your LGA / Ward
            </button>
          </form>

          <div id="form-confirmation" class="hidden space-y-5">
            <p class="text-xs font-medium tracking-[0.12em] text-[#A9C8F0] uppercase">Registration Confirmed</p>
            <h3 class="font-display text-2xl font-normal text-white">Welcome to the Lagos Youth Network</h3>
            <div class="rounded-lg border border-[#3B82F6]/40 bg-black p-4">
              <p class="text-xs text-[#94A3B8]">Official Engagement Reference ID</p>
              <p id="conf-ref" class="mt-1 font-mono text-lg font-semibold text-[#A9C8F0]"></p>
            </div>
            <p id="conf-summary" class="text-sm text-[#CBD5E1]"></p>
            <button id="reset-form-btn" type="button" class="rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8]">Register Another Member</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. Recent Field Engagements & Press Highlights -->
  <section id="press" class="scroll-mt-20 bg-[#F5F7FA] py-20 text-[#0C111B] sm:py-24">
    <div class="mx-auto max-w-7xl px-6">
      <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-xs font-medium tracking-[0.14em] text-[#1D4ED8] uppercase">Field Dispatches · Press Office</p>
          <h2 class="mt-3 font-display text-3xl font-normal tracking-[-0.015em] text-[#0C111B] sm:text-4xl">
            On the Ground: News &amp; Stakeholder Tours
          </h2>
        </div>
        <div id="press-filters" class="flex flex-wrap gap-1.5 rounded-lg border border-[#0C111B]/10 bg-white p-1">
          <button type="button" data-filter="All Updates" class="filter-btn rounded-md bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white">All Updates</button>
          <button type="button" data-filter="LGA Tours" class="filter-btn rounded-md px-3.5 py-2 text-xs font-medium text-[#0C111B]/75 hover:text-[#0C111B]">LGA Tours</button>
          <button type="button" data-filter="Youth & Sports" class="filter-btn rounded-md px-3.5 py-2 text-xs font-medium text-[#0C111B]/75 hover:text-[#0C111B]">Youth &amp; Sports</button>
          <button type="button" data-filter="Official Statements" class="filter-btn rounded-md px-3.5 py-2 text-xs font-medium text-[#0C111B]/75 hover:text-[#0C111B]">Official Statements</button>
        </div>
      </div>

      <div id="press-grid" class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"></div>
    </div>
  </section>

  <!-- 6. Executive Footer -->
  <footer class="border-t border-white/10 bg-black py-14 text-[#E2E8F0]">
    <div class="mx-auto max-w-7xl px-6">
      <div class="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-start md:justify-between">
        <div class="max-w-sm">
          <p class="font-display text-lg font-normal text-white">DAMILARE ORIMOLOYE</p>
          <p class="mt-1 text-xs text-[#A9C8F0]">Office of the APC Lagos State Youth Leader</p>
          <p class="mt-3 text-xs leading-relaxed text-[#94A3B8]">
            All Progressives Congress (APC) Lagos State Secretariat, Acme Road, Ogba, Ikeja, Lagos.
          </p>
        </div>
        <div class="flex flex-wrap gap-6 text-sm text-[#CBD5E1]">
          <a href="#profile" class="hover:text-[#A9C8F0]">Vision &amp; Profile</a>
          <a href="#initiatives" class="hover:text-[#A9C8F0]">Initiatives</a>
          <a href="#lga-hub" class="hover:text-[#A9C8F0]">20 LGAs Hub</a>
          <a href="#press" class="hover:text-[#A9C8F0]">Grassroots Tours</a>
          <a href="#press" class="hover:text-[#A9C8F0]">Press</a>
        </div>
      </div>
      <div class="mt-6 flex flex-col gap-2 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Office of the APC Lagos State Youth Leader. All rights reserved.</p>
        <p class="text-[#A9C8F0]/90">Custom-Coded Concept Preview · Prepared by Oreoluwa Bamidele</p>
      </div>
    </div>
  </footer>

  <!-- Editorial Read Brief Modal -->
  <div id="brief-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
    <div class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-[#F5F7FA] p-6 text-[#0C111B] shadow-2xl sm:p-8">
      <div class="flex items-center justify-between border-b border-[#0C111B]/10 pb-4">
        <span id="modal-meta" class="text-xs font-medium text-[#1D4ED8]"></span>
        <button id="close-modal" type="button" aria-label="Close modal" class="rounded-lg border border-[#0C111B]/15 px-3 py-1.5 text-xs font-medium hover:bg-black hover:text-[#A9C8F0]">Close</button>
      </div>
      <h3 id="modal-title" class="mt-5 font-display text-2xl font-normal text-[#0C111B]"></h3>
      <blockquote id="modal-quote" class="my-5 rounded-lg border border-[#2563EB]/25 bg-white p-4 text-sm font-medium text-[#0C111B]"></blockquote>
      <div id="modal-body" class="space-y-4 text-sm leading-relaxed text-[#0C111B]/85"></div>
      <ul id="modal-resolutions" class="mt-6 space-y-2 rounded-lg border border-[#0C111B]/10 bg-white p-4 text-xs text-[#0C111B]/80"></ul>
    </div>
  </div>

  <script>
    const BRIEFS = ${serializedBriefs};

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('mobile-menu')?.classList.toggle('hidden');
    });

    const selectedTracks = new Set(['Grassroots Mobilization']);
    document.querySelectorAll('.track-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const track = btn.getAttribute('data-track');
        if (selectedTracks.has(track)) {
          selectedTracks.delete(track);
          btn.setAttribute('aria-pressed', 'false');
          btn.className = 'track-btn flex items-center justify-between rounded-lg border border-white/15 bg-black/75 px-4 py-3 text-left text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#A9C8F0]/40';
          btn.querySelector('.track-check').textContent = '';
        } else {
          selectedTracks.add(track);
          btn.setAttribute('aria-pressed', 'true');
          btn.className = 'track-btn flex items-center justify-between rounded-lg border border-[#3B82F6] bg-[#2563EB]/30 px-4 py-3 text-left text-xs font-medium text-[#D6E6FA] transition-colors';
          btn.querySelector('.track-check').textContent = '✓';
        }
      });
    });

    const form = document.getElementById('lga-form');
    const conf = document.getElementById('form-confirmation');
    const errEl = document.getElementById('form-error');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('f-name').value.trim();
      const phone = document.getElementById('f-phone').value.trim();
      const lga = document.getElementById('f-lga').value;
      if (name.length < 3 || phone.length < 10 || !lga || selectedTracks.size === 0) {
        errEl.textContent = 'Please complete your full name, valid WhatsApp number, Lagos LGA, and at least one interest track.';
        errEl.classList.remove('hidden');
        return;
      }
      errEl.classList.add('hidden');
      const code = lga.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();
      const refId = 'APC-LAG-YTH-2026-' + code + Math.floor(1000 + Math.random() * 9000);
      document.getElementById('conf-ref').textContent = refId;
      document.getElementById('conf-summary').textContent = name + ' (' + lga + ' LGA · ' + phone + ') — Tracks: ' + Array.from(selectedTracks).join(', ');
      form.classList.add('hidden');
      conf.classList.remove('hidden');
    });

    document.getElementById('reset-form-btn')?.addEventListener('click', () => {
      form.reset();
      conf.classList.add('hidden');
      form.classList.remove('hidden');
    });

    const grid = document.getElementById('press-grid');
    const modal = document.getElementById('brief-modal');

    function openBrief(id) {
      const b = BRIEFS.find((item) => item.id === id);
      if (!b) return;
      document.getElementById('modal-meta').textContent = b.category + ' · ' + b.date + ' · ' + b.location;
      document.getElementById('modal-title').textContent = b.title;
      document.getElementById('modal-quote').textContent = '“' + b.leadQuote + '”';
      document.getElementById('modal-body').innerHTML = b.paragraphs.map((p) => '<p>' + p + '</p>').join('');
      document.getElementById('modal-resolutions').innerHTML = b.keyResolutions.map((r, i) => '<li><strong>0' + (i + 1) + '.</strong> ' + r + '</li>').join('');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function renderBriefs(filter) {
      const items = filter === 'All Updates' ? BRIEFS : BRIEFS.filter((b) => b.category === filter);
      grid.innerHTML = items.map((b) => (
        '<article class="flex flex-col justify-between rounded-xl border border-[#0C111B]/10 bg-white p-6">' +
          '<div>' +
            '<p class="text-xs text-[#0C111B]/60"><span class="font-medium text-[#1D4ED8]">' + b.category + '</span> · ' + b.date + '</p>' +
            '<h3 class="mt-3 font-display text-xl font-normal leading-snug text-[#0C111B]">' + b.title + '</h3>' +
            '<p class="mt-3 text-sm leading-relaxed text-[#0C111B]/75">' + b.excerpt + '</p>' +
          '</div>' +
          '<button type="button" data-open-brief="' + b.id + '" class="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-[#1D4ED8] hover:text-black">Read Brief →</button>' +
        '</article>'
      )).join('');
      grid.querySelectorAll('[data-open-brief]').forEach((btn) => {
        btn.addEventListener('click', () => openBrief(btn.getAttribute('data-open-brief')));
      });
    }

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.filter-btn').forEach((el) => {
          el.className = 'filter-btn rounded-md px-3.5 py-2 text-xs font-medium text-[#0C111B]/75 hover:text-[#0C111B]';
        });
        btn.className = 'filter-btn rounded-md bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white';
        renderBriefs(filter);
      });
    });

    document.getElementById('close-modal')?.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });

    renderBriefs('All Updates');
  </script>
</body>
</html>`;
}
