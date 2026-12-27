/**
 * Public datasets, listed on the Publications page. Add new entries at the top.
 */

export interface Dataset {
  title: string;
  authors: string[];
  year: number;
  description: string;
  license: string;
  doi: string; // use the DOI that covers all versions
  links: { label: string; href: string }[];
}

export const datasets: Dataset[] = [
  {
    title:
      'MalPDF-EFS: Enhanced Feature Set Dataset for Malicious PDF Detection (Benign, Old, and Recent Malicious Samples)',
    authors: ['Doo-Seop Choi', 'Taeguen Kim', 'BooJoong Kang', 'Eul Gyu Im'],
    year: 2026,
    description:
      'A sample of the feature data used in our Applied Soft Computing paper: 3,000 PDF files (1,000 each of benign, old malicious, and recent malicious) with a basic set of 31 features and an enhanced set of 43 features. Only extracted features are included, not the PDF files.',
    license: 'CC BY 4.0',
    doi: '10.5281/zenodo.23356149',
    links: [
      { label: 'GitHub', href: 'https://github.com/choidslab/MalPDF-EFS' },
      { label: 'Hugging Face', href: 'https://huggingface.co/datasets/doochoi/MalPDF-EFS' },
    ],
  },
];
