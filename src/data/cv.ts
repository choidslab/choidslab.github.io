/**
 * Education, certifications, and interests, rendered on the About page.
 * Work experience is not listed on the site; it belongs in the CV PDF
 * (see `cvUrl` in src/config/site.ts).
 */

export interface TimelineItem {
  title: string;
  org: string;
  period: string;
  details?: string[];
}

export const education: TimelineItem[] = [
  {
    title: 'Ph.D. in Computer Science',
    org: 'Hanyang University, Seoul, South Korea',
    period: '2022. 03 – 2026. 08',
    details: [
      'Dissertation: “Malicious PDF File Detection Based on Temporal Analysis of Features”',
      'Software Security Laboratory (advisor: Prof. Eul Gyu Im)',
      'Research on AI-based malware analysis (document-based malware) and network intrusion detection',
    ],
  },
  {
    title: 'M.S. in Computer and Software',
    org: 'Hanyang University, Seoul, South Korea',
    period: '2015. 09 – 2017. 08',
  },
  {
    title: 'B.E. in Computer Engineering',
    org: 'Myongji University, Yongin, South Korea',
    period: '2006. 03 – 2013. 02',
  },
];

export const certifications: string[] = [
  'Engineer Information Security (정보보안기사), Korea',
  'Engineer Information Processing (정보처리기사), Korea',
];

export const interests: string[] = [
  'Malicious Document Detection',
  'Network Intrusion Detection',
  'LLM-based Malware Detection',
  'AI Agent Security',
];
