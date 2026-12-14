export type PressCategory = 'All Updates' | 'LGA Tours' | 'Youth & Sports' | 'Official Statements';

export type InterestTrack =
  | 'Grassroots Mobilization'
  | 'Sports & Talent Empowerment'
  | 'Town Hall RSVP'
  | 'Policy & Ideas';

export type IbileDivision = 'Ikeja' | 'Badagry' | 'Ikorodu' | 'Lagos Island' | 'Epe';

export interface LgaEntry {
  name: string;
  division: IbileDivision;
}

export interface PressBrief {
  id: string;
  title: string;
  category: Exclude<PressCategory, 'All Updates'>;
  date: string;
  location: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  linkedTrack: InterestTrack;
  leadQuote: string;
  paragraphs: string[];
  keyResolutions: string[];
}

export const HERO_PORTRAIT_URL =
  'https://res.cloudinary.com/driutxwdh/image/upload/v1797238378/damilare_primoloye_pnw03j.jpg';

export const LAGOS_LGAS: LgaEntry[] = [
  { name: 'Agege', division: 'Ikeja' },
  { name: 'Ajeromi-Ifelodun', division: 'Badagry' },
  { name: 'Alimosho', division: 'Ikeja' },
  { name: 'Amuwo-Odofin', division: 'Badagry' },
  { name: 'Apapa', division: 'Lagos Island' },
  { name: 'Badagry', division: 'Badagry' },
  { name: 'Epe', division: 'Epe' },
  { name: 'Eti-Osa', division: 'Lagos Island' },
  { name: 'Ibeju-Lekki', division: 'Epe' },
  { name: 'Ifako-Ijaiye', division: 'Ikeja' },
  { name: 'Ikeja', division: 'Ikeja' },
  { name: 'Ikorodu', division: 'Ikorodu' },
  { name: 'Kosofe', division: 'Ikeja' },
  { name: 'Lagos Island', division: 'Lagos Island' },
  { name: 'Lagos Mainland', division: 'Lagos Island' },
  { name: 'Mushin', division: 'Ikeja' },
  { name: 'Ojo', division: 'Badagry' },
  { name: 'Oshodi-Isolo', division: 'Ikeja' },
  { name: 'Shomolu', division: 'Ikeja' },
  { name: 'Surulere', division: 'Lagos Island' },
];

export const IBILE_DIVISIONS: IbileDivision[] = [
  'Ikeja',
  'Badagry',
  'Ikorodu',
  'Lagos Island',
  'Epe',
];

export const INTEREST_TRACKS: InterestTrack[] = [
  'Grassroots Mobilization',
  'Sports & Talent Empowerment',
  'Town Hall RSVP',
  'Policy & Ideas',
];

export const CREDENTIAL_LEDGER = [
  {
    label: 'Academic Foundation',
    value: 'B.Sc. & M.Sc. in Psychology',
    detail: 'Behavioral science, youth counseling & organizational strategy',
  },
  {
    label: 'Former Executive Office',
    value: 'Senior Special Assistant to the Governor',
    detail: 'Lagos State Grassroots Sports Development',
  },
  {
    label: 'Current Mandate',
    value: 'State Youth Leader, APC Lagos',
    detail: 'All Progressives Congress — Lagos State Chapter',
  },
  {
    label: 'Operational Footprint',
    value: '20 LGAs · 37 LCDAs · 245 Wards',
    detail: 'Unified coordination across all five IBILE divisions',
  },
];

export const TRACK_RECORD_PILLARS = [
  {
    index: '01',
    metric: '20 LGAs & 37 LCDAs',
    subtitle: 'Grassroots Reach',
    description:
      'Building a direct, accountable youth structure from the ward executive level to the State Secretariat—ensuring young artisans, students, and professionals have an unmistakable voice in every Lagos division.',
  },
  {
    index: '02',
    metric: 'Youth & Sports Strategy',
    subtitle: 'Proven Governance Track Record',
    description:
      'Drawing from hands-on executive leadership in Lagos State Grassroots Sports Development to expand disciplined talent pipelines, mentorship frameworks, and sustainable enterprise pathways for young residents.',
  },
  {
    index: '03',
    metric: 'Lawful Civic Participation',
    subtitle: 'Non-Violence & Democratic Engagement',
    description:
      'Championing constructive, issue-based participation and voter readiness—mobilizing Lagos youths to reject political violence and shape governance through organized, peaceful civic action.',
  },
];

export const PRESS_CATEGORIES: PressCategory[] = [
  'All Updates',
  'LGA Tours',
  'Youth & Sports',
  'Official Statements',
];

export const PRESS_BRIEFS: PressBrief[] = [
  {
    id: 'ojo-lga-stakeholders',
    title: 'Ojo LGA Grassroots Youth Stakeholders Engagement',
    category: 'LGA Tours',
    date: 'October 18, 2026',
    location: 'Ojo Local Government Area, Badagry Division',
    readTime: '3 min brief',
    excerpt:
      'Strengthening ward-level youth structures and listening directly to young residents, student leaders, and community coordinators across Ojo.',
    image: '/src/assets/images/ojo_stakeholders_1797235682532.jpg',
    imageAlt: 'Young Lagos community leaders in discussion at the Ojo LGA stakeholders dialogue',
    linkedTrack: 'Grassroots Mobilization',
    leadQuote:
      'Sustainable party strength begins when every ward youth coordinator is heard, equipped, and treated as an active partner in local development.',
    paragraphs: [
      'As part of the ongoing statewide constituency engagement across all five IBILE divisions, Mr. Damilare Orimoloye convened an interactive stakeholders session with youth executives, tertiary student representatives, artisans, and ward mobilizers across Ojo LGA and its adjoining LCDAs.',
      'Discussions centered on practical youth inclusion in community projects, transparent ward communication channels, and structured quarterly town halls that bridge the gap between young citizens and elected local council representatives.',
      'Addressing delegates, the APC Lagos State Youth Leader reaffirmed that youth mobilization in Lagos must go beyond seasonal rallies to deliver consistent civic mentorship, skill-building linkages, and measurable neighborhood impact.',
    ],
    keyResolutions: [
      'Establishment of monthly ward-to-LGA digital feedback briefs across Ojo, Iba, and Oto-Awori.',
      'Onboarding of student union and community youth coordinators into the statewide APC Lagos Youth Hub.',
      'Joint monitoring framework for local youth enterprise and grassroots sports initiatives.',
    ],
  },
  {
    id: 'peaceful-civic-participation-2027',
    title: 'Championing Peaceful, Lawful Youth Participation Ahead of 2027',
    category: 'Official Statements',
    date: 'September 29, 2026',
    location: 'APC Lagos State Secretariat, Ikeja',
    readTime: '4 min brief',
    excerpt:
      'Mobilizing young Lagosians to reject electoral violence, deepen civic awareness, and own the democratic process constructively.',
    image: '/src/assets/images/civic_forum_lagos_1797235684427.jpg',
    imageAlt: 'Youth leader speaking from a lectern to young Lagosians at a civic leadership forum',
    linkedTrack: 'Town Hall RSVP',
    leadQuote:
      'Young Lagosians are builders, innovators, and future executives—never instruments of disruption. Our collective strength lies in peaceful, organized, and lawful participation.',
    paragraphs: [
      'Speaking at a cross-divisional civic leadership forum in Ikeja, Mr. Damilare Orimoloye issued a clear call for disciplined, violence-free political engagement among young people across Lagos State as preparations gather momentum toward the 2027 civic cycle.',
      'Applying perspectives from his background in Psychology and community leadership, he emphasized that constructive dialogue, voter education, and respectful policy debate are the surest ways for youths to secure enduring leadership seats.',
      'He directed all 20 LGA Youth Leaders and 37 LCDA coordinators to embed civic conduct pledges and voter awareness clinics into their regular ward meetings, reinforcing Lagos State’s reputation for progressive, peaceful democracy.',
    ],
    keyResolutions: [
      'Statewide rollout of Youth Civic Conduct & Peaceful Engagement Workshops across all 20 LGAs.',
      'Dedicated policy submission desk allowing young residents to propose agenda items ahead of divisional town halls.',
      'Structured voter education partnerships with campuses, trade associations, and young professional networks.',
    ],
  },
  {
    id: 'grassroots-sports-to-empowerment',
    title: 'From Grassroots Sports to Statewide Youth Empowerment',
    category: 'Youth & Sports',
    date: 'September 12, 2026',
    location: 'Surulere & Epe Divisions, Lagos',
    readTime: '3 min brief',
    excerpt:
      'Scaling proven lessons from Lagos grassroots sports development into sustainable skills, mentorship, and enterprise initiatives.',
    image: '/src/assets/images/grassroots_sports_lagos_1797235684145.jpg',
    imageAlt: 'Young Lagos athletes competing during a golden-hour grassroots football and athletics tournament',
    linkedTrack: 'Sports & Talent Empowerment',
    leadQuote:
      'Grassroots sports taught us a timeless governance lesson: when you create structured arenas for young talent, discipline flourishes and entire neighborhoods thrive.',
    paragraphs: [
      'Building on his prior service as Senior Special Assistant to the Lagos State Governor on Grassroots Sports Development, Mr. Damilare Orimoloye outlined an integrated empowerment model linking community athletics with practical vocational and digital readiness.',
      'Speaking during a divisional youth showcase connecting young athletes and youth coordinators from Surulere and Epe, he noted that community tournaments serve not only as talent discovery platforms but also as unifying civic spaces that foster teamwork and resilience.',
      'Through the Office of the APC Lagos State Youth Leader, new collaborative tracks are pairing neighborhood sports academies with career mentorship, entrepreneurship clinics, and local leadership fellowships across all 57 council areas.',
    ],
    keyResolutions: [
      'Inter-LGA youth sports and enterprise festivals scheduled across all five Lagos divisions.',
      'Mentorship pairing between grassroots sports coordinators and young creative and tech entrepreneurs.',
      'Open nomination window for local community pitches and youth clubs via the 20 LGAs Hub.',
    ],
  },
];
