/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — single source of truth for site identity.
 *
 *  When this personal site grows into a research lab site,
 *  change `siteName`, `tagline`, and `emails` here and the
 *  whole site updates. No other file needs editing.
 * ─────────────────────────────────────────────────────────────
 */

export const SITE = {
  /** Shown in the header logo, browser tab, and footer. */
  siteName: 'Doo-Seop Choi',

  /** Short label under / next to the site name (header + hero). */
  tagline: 'AI × Cybersecurity Researcher',

  /** Short mono handle used in decorative terminal touches
   *  (e.g. the hero prompt `~/dschoi $`). Update on rebrand. */
  handle: 'dschoi',

  /** Future lab identity — flip `useLabBranding` to true later. */
  lab: {
    useLabBranding: false,
    name: 'DAIS Lab',
    fullName: 'Data & AI Security Lab',
  },

  /** Deployed URL. */
  url: 'https://dschoi.dslab.kr',

  /** Contact emails — first entry is primary. Replace the Hanyang
   *  address later by editing this array only. */
  emails: ['dschoi@dslab.kr', 'dslab0915@hanyang.ac.kr'],

  /** Degree line shown on Home / About / Contact.
   *  When a new position starts, replace it with the position and
   *  affiliation, and update the first sentence on Home and About
   *  and the "Education" card title on Contact. */
  credential: 'Ph.D. in Computer Science, Hanyang University',

  /** CV PDF link (e.g. a Google Drive share URL).
   *  Empty: the CV menu opens the /cv/ page with a short notice.
   *  Set:   the CV menu opens this URL directly in a new tab. */
  cvUrl: '' as string,

  /** Social / scholarly profiles. Add or remove freely. */
  socials: {
    googleScholar: 'https://scholar.google.com/citations?user=YTLlDpgAAAAJ',
    github: 'https://github.com/choidslab',
    // linkedin: '',
    // orcid: '',
  },

  /** SEO description. */
  description:
    'Doo-Seop Choi, Ph.D. in Computer Science (Hanyang University). Research on malicious document detection and network intrusion detection, with interests in LLM-based malware detection and AI agent security.',

  /** Navigation. Order matters. To add a Members page later,
   *  add `{ label: 'Members', href: '/members' }` here and create
   *  `src/pages/members.astro`. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Research', href: '/research/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'News', href: '/news/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'CV', href: '/cv/' }, // opens `cvUrl` directly once it is set
    { label: 'Contact', href: '/contact/' },
  ],
} as const;

/** Display name used in publication author lists (bolded). */
export const AUTHOR_ME = 'Doo-Seop Choi';
