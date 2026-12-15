import { validateUpdates } from '@/utils/updates';

export type UpdateCategory =
  | 'Research'
  | 'Publication'
  | 'Award'
  | 'Fellowship'
  | 'Talk'
  | 'Conference'
  | 'Event'
  | 'Training'
  | 'Academic Service';

export interface UpdateLink {
  label: string;
  href: string;
}

export interface AcademicUpdate {
  /** Stable fragment used by /updates/#slug. Do not change after publishing. */
  slug: string;
  /**
   * ISO date with only the precision that is verified: YYYY, YYYY-MM, or YYYY-MM-DD.
   * For multi-day updates (courses, workshops, conferences) this is the start date.
   */
  date: string;
  /**
   * Optional last day of a multi-day update, as an ISO YYYY-MM-DD date.
   * Only allowed when `date` is a full YYYY-MM-DD date, and it must be later than `date`.
   * Checked at build time by `validateUpdates` in `src/utils/updates.ts`.
   */
  endDate?: string;
  category: UpdateCategory;
  title: string;
  description: string;
  location?: string;
  links?: UpdateLink[];
}

export interface UpdateCategoryMeta {
  label: string;
  filterLabel: string;
  color: string;
  darkColor: string;
}

/**
 * Muted colors derived from the site's navy, terracotta, and natural-paper palette.
 * Category labels remain visible alongside color markers so meaning never depends on color alone.
 */
export const updateCategoryMeta: Record<UpdateCategory, UpdateCategoryMeta> = {
  Publication: {
    label: 'Publication',
    filterLabel: 'Publications',
    color: '#1E3A8A',
    darkColor: '#91AAFF',
  },
  Research: {
    label: 'Research',
    filterLabel: 'Research',
    color: '#315C57',
    darkColor: '#7CE3D1',
  },
  Fellowship: {
    label: 'Fellowship',
    filterLabel: 'Fellowships',
    color: '#6C4B78',
    darkColor: '#D3A6E0',
  },
  Award: {
    label: 'Award',
    filterLabel: 'Awards',
    color: '#9A3F2C',
    darkColor: '#FF9A80',
  },
  Talk: {
    label: 'Talk',
    filterLabel: 'Talks',
    color: '#75501E',
    darkColor: '#E4B76B',
  },
  Conference: {
    label: 'Conference',
    filterLabel: 'Conferences',
    color: '#3F5C7A',
    darkColor: '#9FBAD6',
  },
  Event: {
    label: 'Event',
    filterLabel: 'Events',
    color: '#6B5935',
    darkColor: '#CBB47D',
  },
  Training: {
    label: 'Training',
    filterLabel: 'Training',
    color: '#7A3E5C',
    darkColor: '#E79BC0',
  },
  'Academic Service': {
    label: 'Academic Service',
    filterLabel: 'Academic service',
    color: '#4F5D3A',
    darkColor: '#B6C890',
  },
};

export const academicUpdates: AcademicUpdate[] = validateUpdates([
  {
    slug: 'inpaktuday-2026',
    date: '2026-11-26',
    category: 'Event',
    title: 'Attended INPAKTUDAY 2026 as a MONDRAGON Sariak finalist',
    description:
      'Took part in INPAKTUDAY, the MONDRAGON youth meeting where the finalists of the TFG-TFM MONDRAGON Sariak awards presented their work and the awards ceremony was held. I attended as a finalist in two categories.',
    location: 'Vitoria-Gasteiz, Spain',
    links: [
      {
        label: 'INPAKTUDAY 2026',
        href: 'https://www.tulankide.com/es/mondragon-ha-reunido-hoy-a-cerca-de-200-jovenes-y-profesionales-en-inpaktuday',
      },
    ],
  },
  {
    slug: 'secresy4you-kickoff',
    date: '2026-11-26',
    category: 'Event',
    title: 'SecReSy4You Doctoral Network kick-off meeting',
    description:
      'The SecReSy4You Marie Skłodowska-Curie Doctoral Network officially launched with its kick-off meeting, bringing together the consortium and the ten doctoral candidates working on the security and resilience of critical cyber-physical systems.',
    location: 'University of Cyprus, Nicosia, Cyprus',
    links: [
      { label: 'Kick-off meeting', href: 'https://secresy4you.eu/wp-content/kickoff/index.html' },
    ],
  },
  {
    slug: 'msca-fellowship',
    date: '2026-11-01',
    category: 'Fellowship',
    title: 'Began the Marie Skłodowska-Curie doctoral fellowship',
    description:
      'Joined the SecReSy4You Doctoral Network at the University of Padua to research security and resilience in cyber-physical systems.',
    links: [{ label: 'SecReSy4You', href: 'https://secresy4you.eu/' }],
  },
  {
    slug: 'phd-start',
    date: '2026-11-01',
    category: 'Research',
    title: 'Started the PhD at the University of Padua',
    description:
      'Began the PhD in Brain, Mind, and Computer Science, with a research focus on cybersecurity.',
    links: [{ label: 'UniPD', href: 'https://www.unipd.it/' }],
  },
  {
    slug: 'mondragon-finalist',
    date: '2026-10-22',
    category: 'Award',
    title: 'Selected as a finalist in two MONDRAGON Sariak categories',
    description:
      'Recognised as a finalist in the Danobatgroup Award for Digital Transformation and the IKERLAN Award for the Most Innovative Project.',
    links: [
      {
        label: 'Awards programme',
        href: 'https://shakinghub.com/premios-tfg-tfm-mondragon-sariak-2026/?lang=en',
      },
    ],
  },
  {
    slug: 'smart-parking-paper-presented-sat-cps-2026',
    date: '2026-06-25',
    category: 'Conference',
    title: 'Work presented at SaT-CPS 2026',
    description:
      'One of the authors presented “Attack Modelling and Intrusion Detection in a CAN-Based Smart Parking Cyber-Physical System” at the 6th ACM Workshop on Secure and Trustworthy Cyber-Physical Systems, co-located with ACM CODASPY 2026.',
    location: 'Frankfurt am Main, Germany',
    links: [
      {
        label: 'Paper',
        href: 'https://doi.org/10.1145/3806008.3811701',
      },
      {
        label: 'SaT-CPS 2026',
        href: 'https://sites.google.com/view/sat-cps2026/',
      },
    ],
  },
  {
    slug: 'talk-2026-05-15',
    date: '2026-05-15',
    category: 'Talk',
    title: 'Invited talk at UJACKING Hacking Week',
    description:
      'Presented “Hack your CAN... and your Car: Can a real car be hacked?”.',
    location: 'University of Jaén, Spain',
    links: [
      {
        label: 'Slides',
        href: '/slides/UJACKING_presentacion_share.pdf',
      },
    ],
  },
  {
    slug: 'smart-parking-paper-accepted-sat-cps-2026',
    date: '2026-04-18',
    category: 'Publication',
    title: 'Paper accepted at 6th ACM Workshop on Secure and Trustworthy Cyber-Physical Systems (SaT-CPS) 2026',
    description:
      'The paper “Attack Modelling and Intrusion Detection in a CAN-Based Smart Parking Cyber-Physical System” was accepted for presentation at the 6th ACM Workshop on Secure and Trustworthy Cyber-Physical Systems.',
    links: [
      {
        label: 'Paper',
        href: 'https://doi.org/10.1145/3806008.3811701',
      },
      {
        label: 'SaT-CPS 2026',
        href: 'https://sites.google.com/view/sat-cps2026/',
      },
    ],
  },
  {
    slug: 'masters-thesis-defense',
    date: '2026-03-26',
    category: 'Event',
    title: "Master's thesis defense: Development of Security Auditing Solutions for Automotive In-Vehicle Networks",
    description: "Defended my Master's thesis. Awarded with distinction.",
  },
  {
    slug: 'initg-malaga-2025',
    date: '2025-11-29',
    endDate: '2025-11-30',
    category: 'Training',
    title: 'Completed init.g(malaga) 2025 at Google',
    description:
      'Completed init.g(malaga), the entry-level cybersecurity and responsible AI workshop for students run by Google’s Security, Safety and Privacy team at the Google Safety Engineering Center (GSEC) in Málaga.',
    location: 'GSEC Málaga, Spain',
  },
  {
    slug: 'qiskit-fall-fest-malaga-2025',
    date: '2025-11-25',
    category: 'Award',
    title: 'Best Dissemination Resource award at Málaga Qiskit Fall Fest 2025',
    description:
      'Took part in Málaga Qiskit Fall Fest 2025, a quantum computing training event organised by Quant·UMA in collaboration with IBM Quantum, with hands-on workshops and programming challenges in Qiskit. Received the award for Best Dissemination Resource.',
    location: 'University of Málaga, Spain',
    links: [{ label: 'Málaga Qiskit Fall Fest 2025', href: 'https://quant.uma.es/malaga-qiskit-fall-fest-2025/' }],
  },
  {
    slug: 'oracle-reto-ensena-3-first-place',
    date: '2025-09-24',
    category: 'Award',
    title: 'First place in Oracle Spain’s university hackathon (Reto Enseña 3.0)',
    description:
      'Our team, NCIS Lab, won first place nationally in Reto Enseña 3.0, the annual university hackathon of Oracle Spain’s Programa Enseña, powered by hackrocks and themed “La canción del verano”. The award was presented at Oracle’s office in Málaga TechPark.',
    location: 'Málaga, Spain',
    links: [
      {
        label: 'UMA news',
        href: 'https://www.uma.es/sala-de-prensa/noticias/oracle-reconoce-el-talento-que-genera-la-universidad-de-malaga/',
      },
    ],
  },
  {
    slug: 'course-ethical-hacking-cyberdefence-2025',
    date: '2025-06-23',
    endDate: '2025-06-27',
    category: 'Training',
    title: 'Completed the Ethical Hacking and Cyber Defence course',
    description:
      '20-hour in-person course taught by Sofistic, within the UMA International Chair funded by INCIBE.',
    location: 'University of Málaga, Spain',
  },
  {
    slug: 'course-cyber-threat-defense-2025',
    date: '2025-06-09',
    endDate: '2025-06-13',
    category: 'Training',
    title: 'Completed the Cyber Threat Defense course',
    description:
      '20-hour in-person course taught by Sofistic, within the UMA International Chair funded by INCIBE.',
    location: 'University of Málaga, Spain',
  },
]);
