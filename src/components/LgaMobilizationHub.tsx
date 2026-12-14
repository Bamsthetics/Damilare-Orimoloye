import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, RotateCcw } from 'lucide-react';
import {
  IBILE_DIVISIONS,
  INTEREST_TRACKS,
  LAGOS_LGAS,
  type IbileDivision,
  type InterestTrack,
} from '../data/content';

interface RegistrationRecord {
  referenceId: string;
  fullName: string;
  whatsapp: string;
  lga: string;
  division: IbileDivision;
  ward: string;
  tracks: InterestTrack[];
  note: string;
  submittedAt: string;
}

interface LgaMobilizationHubProps {
  preselectedTrack?: InterestTrack | null;
  focusTrigger?: number;
}

const STORAGE_KEY = 'apc_lagos_youth_last_registration_v1';

function generateReferenceId(lga: string): string {
  const cleanCode = lga
    .replace(/[^A-Za-z]/g, '')
    .slice(0, 3)
    .toUpperCase()
    .padEnd(3, 'X');
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `APC-LAG-YTH-2026-${cleanCode}${randomDigits}`;
}

function isValidWhatsAppPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, '');
  return /^(\+234|234|0)[789][01]\d{8}$/.test(digits) || /^\+?\d{10,15}$/.test(digits);
}

export function LgaMobilizationHub({
  preselectedTrack,
  focusTrigger,
}: LgaMobilizationHubProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [activeDivision, setActiveDivision] = useState<IbileDivision>('Ikeja');
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [selectedLga, setSelectedLga] = useState('');
  const [ward, setWard] = useState('');
  const [selectedTracks, setSelectedTracks] = useState<InterestTrack[]>([
    'Grassroots Mobilization',
  ]);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    whatsapp?: string;
    lga?: string;
    tracks?: string;
  }>({});
  const [confirmation, setConfirmation] = useState<RegistrationRecord | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as RegistrationRecord) : null;
    } catch {
      return null;
    }
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedTrack) {
      setConfirmation(null);
      setSelectedTracks((prev) =>
        prev.includes(preselectedTrack) ? prev : [...prev, preselectedTrack]
      );
    }
  }, [preselectedTrack]);

  useEffect(() => {
    if (focusTrigger && focusTrigger > 0) {
      setConfirmation(null);
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const divisionLgas = LAGOS_LGAS.filter((item) => item.division === activeDivision);

  const toggleTrack = (track: InterestTrack) => {
    setSelectedTracks((prev) => {
      const next = prev.includes(track)
        ? prev.filter((item) => item !== track)
        : [...prev, track];
      if (next.length > 0 && errors.tracks) {
        setErrors((curr) => ({ ...curr, tracks: undefined }));
      }
      return next;
    });
  };

  const handleQuickPickLga = (lgaName: string) => {
    setConfirmation(null);
    setSelectedLga(lgaName);
    if (errors.lga) {
      setErrors((curr) => ({ ...curr, lga: undefined }));
    }
  };

  const handleLgaSelectChange = (value: string) => {
    setSelectedLga(value);
    const matched = LAGOS_LGAS.find((item) => item.name === value);
    if (matched) {
      setActiveDivision(matched.division);
    }
    if (errors.lga) {
      setErrors((curr) => ({ ...curr, lga: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Please enter your full name (at least 3 characters).';
    }
    if (!isValidWhatsAppPhone(whatsapp.trim())) {
      nextErrors.whatsapp = 'Enter a valid WhatsApp number (e.g. 0803 123 4567 or +2348031234567).';
    }
    if (!selectedLga) {
      nextErrors.lga = 'Select your Lagos Local Government Area.';
    }
    if (selectedTracks.length === 0) {
      nextErrors.tracks = 'Select at least one participation track.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const lgaRecord = LAGOS_LGAS.find((item) => item.name === selectedLga);
    const record: RegistrationRecord = {
      referenceId: generateReferenceId(selectedLga),
      fullName: fullName.trim(),
      whatsapp: whatsapp.trim(),
      lga: selectedLga,
      division: lgaRecord?.division ?? 'Ikeja',
      ward: ward.trim() || 'General LGA Desk',
      tracks: selectedTracks,
      note: note.trim(),
      submittedAt: new Intl.DateTimeFormat('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date()),
    };

    setErrors({});
    setConfirmation(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write restriction in private contexts
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setFullName('');
    setWhatsapp('');
    setWard('');
    setNote('');
    setErrors({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);
  };

  const handleCopyRef = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.referenceId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="lga-hub"
      className="relative scroll-mt-20 border-t border-white/10 bg-black py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Constituency Briefing & Interactive IBILE Division Directory */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#A9C8F0] uppercase">
              20 LGAs Hub · Direct Constituency Desk
            </p>
            <h2 className="mt-4 font-display text-3xl font-normal leading-[1.12] tracking-[-0.015em] text-white text-balance sm:text-4xl">
              Lagos Youth Mobilization &amp; Town Hall RSVP
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#CBD5E1]">
              Whether you are a ward coordinator, student leader, grassroots sports organizer, or
              young professional, connect directly with the Office of the APC Lagos State Youth
              Leader to register your LGA presence, submit community proposals, or reserve your seat
              at upcoming divisional town halls.
            </p>

            {/* Interactive IBILE Division Explorer */}
            <div className="mt-8 border-t border-white/12 pt-7">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-base font-normal text-[#A9C8F0]">
                  IBILE Divisional Quick-Select
                </h3>
                <span className="text-xs text-[#94A3B8] tabular-nums">5 Divisions · 20 LGAs</span>
              </div>
              <p className="mt-1.5 text-xs text-[#94A3B8]">
                Choose a division to inspect its Local Government Areas and pre-fill your
                registration.
              </p>

              <div
                className="mt-4 flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Lagos IBILE Divisions"
              >
                {IBILE_DIVISIONS.map((division) => {
                  const isActive = activeDivision === division;
                  return (
                    <button
                      key={division}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDivision(division)}
                      className={`rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                        isActive
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#0B0E14] text-[#CBD5E1] hover:bg-[#131926] hover:text-[#A9C8F0]'
                      }`}
                    >
                      {division}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-lg border border-white/12 bg-[#0B0E14] p-4">
                <div className="flex items-center justify-between text-xs text-[#A9C8F0]/85">
                  <span>{activeDivision} Division LGAs</span>
                  <span className="tabular-nums">{divisionLgas.length} councils</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {divisionLgas.map((item) => {
                    const isPicked = selectedLga === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => handleQuickPickLga(item.name)}
                        className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isPicked
                            ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                            : 'border-white/15 bg-black text-[#E2E8F0] hover:border-[#3B82F6] hover:text-[#A9C8F0]'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Registration Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#3B82F6]/30 bg-[#0B0E14] p-6 shadow-xl sm:p-8">
              {confirmation ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex flex-col gap-4 border-b border-white/12 pb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium tracking-[0.1em] text-[#A9C8F0] uppercase">
                          Registration Confirmed
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-normal text-white">
                          Welcome to the Lagos Youth Network
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Reference ID Box */}
                  <div className="flex flex-col gap-3 rounded-lg border border-[#3B82F6]/40 bg-black p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs text-[#94A3B8]">Official Engagement Reference ID</p>
                      <p className="mt-1 font-mono text-lg font-semibold tracking-wide text-[#A9C8F0] tabular-nums">
                        {confirmation.referenceId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#3B82F6]/40 px-4 py-2 text-xs font-medium text-[#D6E6FA] transition-colors hover:bg-[#2563EB]/25 whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#A9C8F0]" />
                          <span>Reference Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Reference ID</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Recorded Submission Summary */}
                  <dl className="grid grid-cols-1 gap-4 rounded-lg border border-white/10 bg-black/60 p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#94A3B8]">Full Name</dt>
                      <dd className="mt-1 font-medium text-white">{confirmation.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#94A3B8]">WhatsApp Line</dt>
                      <dd className="mt-1 font-medium text-white tabular-nums">
                        {confirmation.whatsapp}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#94A3B8]">Local Government Area</dt>
                      <dd className="mt-1 font-medium text-white">
                        {confirmation.lga}{' '}
                        <span className="text-xs font-normal text-[#A9C8F0]/85">
                          ({confirmation.division} Division)
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#94A3B8]">Ward / Community</dt>
                      <dd className="mt-1 font-medium text-white">{confirmation.ward}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#94A3B8]">Selected Participation Tracks</dt>
                      <dd className="mt-1.5 text-sm font-medium text-[#A9C8F0]">
                        {confirmation.tracks.join('  ·  ')}
                      </dd>
                    </div>
                    {confirmation.note && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#94A3B8]">Community Note</dt>
                        <dd className="mt-1 text-sm text-[#CBD5E1]">{confirmation.note}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#94A3B8]">
                      Logged {confirmation.submittedAt} · Desk routing: {confirmation.lga} LGA Youth
                      Coordinator
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Register Another Member</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-white/12 pb-5">
                    <h3 className="font-display text-xl font-normal text-white">
                      LGA Coordinator &amp; Youth Registration
                    </h3>
                    <p className="mt-1 text-sm text-[#94A3B8]">
                      Receive town hall invitations, ward updates, and direct empowerment briefs
                      from the Youth Leader&apos;s office.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="youth-fullname"
                        className="block text-xs font-medium tracking-wide text-[#D6E6FA]"
                      >
                        Full Name <span className="text-[#3B82F6]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="youth-fullname"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((c) => ({ ...c, fullName: undefined }));
                        }}
                        placeholder="e.g. Adebayo Ogunleye"
                        className={`mt-2 w-full rounded-lg border bg-black px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${
                          errors.fullName ? 'border-red-400/80' : 'border-white/15'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-300">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="youth-whatsapp"
                        className="block text-xs font-medium tracking-wide text-[#D6E6FA]"
                      >
                        WhatsApp Phone Number <span className="text-[#3B82F6]">*</span>
                      </label>
                      <input
                        id="youth-whatsapp"
                        type="tel"
                        autoComplete="tel"
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(e.target.value);
                          if (errors.whatsapp) setErrors((c) => ({ ...c, whatsapp: undefined }));
                        }}
                        placeholder="e.g. 0803 123 4567"
                        className={`mt-2 w-full rounded-lg border bg-black px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${
                          errors.whatsapp ? 'border-red-400/80' : 'border-white/15'
                        }`}
                      />
                      {errors.whatsapp && (
                        <p className="mt-1.5 text-xs text-red-300">{errors.whatsapp}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="youth-lga"
                        className="block text-xs font-medium tracking-wide text-[#D6E6FA]"
                      >
                        Local Government Area (20 Lagos LGAs){' '}
                        <span className="text-[#3B82F6]">*</span>
                      </label>
                      <select
                        id="youth-lga"
                        value={selectedLga}
                        onChange={(e) => handleLgaSelectChange(e.target.value)}
                        className={`mt-2 w-full rounded-lg border bg-black px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${
                          errors.lga ? 'border-red-400/80' : 'border-white/15'
                        }`}
                      >
                        <option value="" className="bg-black text-[#94A3B8]">
                          Select your Lagos LGA...
                        </option>
                        {LAGOS_LGAS.map((item) => (
                          <option
                            key={item.name}
                            value={item.name}
                            className="bg-black text-white"
                          >
                            {item.name} ({item.division} Division)
                          </option>
                        ))}
                      </select>
                      {errors.lga && <p className="mt-1.5 text-xs text-red-300">{errors.lga}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="youth-ward"
                        className="block text-xs font-medium tracking-wide text-[#D6E6FA]"
                      >
                        Ward or LCDA <span className="text-[#64748B]">(Optional)</span>
                      </label>
                      <input
                        id="youth-ward"
                        type="text"
                        value={ward}
                        onChange={(e) => setWard(e.target.value)}
                        placeholder="e.g. Ward C · Ojodu LCDA"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                      />
                    </div>
                  </div>

                  {/* Interactive Interest Track Selector */}
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="block text-xs font-medium tracking-wide text-[#D6E6FA]">
                        Interest Track <span className="text-[#3B82F6]">*</span>
                      </span>
                      <span className="text-xs text-[#94A3B8]">Select one or more</span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {INTEREST_TRACKS.map((track) => {
                        const active = selectedTracks.includes(track);
                        return (
                          <button
                            key={track}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleTrack(track)}
                            className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                              active
                                ? 'border-[#3B82F6] bg-[#2563EB]/30 text-[#D6E6FA]'
                                : 'border-white/15 bg-black/75 text-[#CBD5E1] hover:border-[#A9C8F0]/40 hover:text-white'
                            }`}
                          >
                            <span>{track}</span>
                            <span
                              className={`ml-2 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                                active
                                  ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                                  : 'border-white/25 text-transparent'
                              }`}
                              aria-hidden="true"
                            >
                              <Check className="h-3 w-3" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.tracks && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.tracks}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="youth-note"
                      className="block text-xs font-medium tracking-wide text-[#D6E6FA]"
                    >
                      Community Proposal or Town Hall Question{' '}
                      <span className="text-[#64748B]">(Optional)</span>
                    </label>
                    <textarea
                      id="youth-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Share a ward priority, youth sports request, or policy recommendation..."
                      className="mt-2 w-full resize-none rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#94A3B8]">
                      Instant reference ID generated upon submission for town hall check-in.
                    </p>
                    <button
                      type="submit"
                      className="rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9C8F0] whitespace-nowrap shrink-0"
                    >
                      Register Your LGA / Ward
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
