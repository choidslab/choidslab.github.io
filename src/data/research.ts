/**
 * Research interests shown on the Home and Research pages.
 * 01-02 are backed by publications; 03-04 are planned directions.
 * Keep the wording of planned items as interests, not results.
 */

export interface ResearchArea {
  id: string;
  index: string; // "01" style label
  title: string;
  short: string; // one-line summary for cards
  description: string; // full paragraph for the Research page
  keywords: string[];
  link?: { label: string; href: string }; // optional link after the description
}

export const researchAreas: ResearchArea[] = [
  {
    id: 'malicious-documents',
    index: '01',
    title: 'Malicious Document Detection',
    short:
      'Machine learning-based detection of malicious PDF files, with attention to how their features change over time.',
    description:
      'Malware is often delivered through document files rather than executables. My work in this area focuses on PDF. In a paper published in Applied Soft Computing, we compared old and recent malicious PDF files, found that a model trained on old samples performed worse on recent ones, and added 12 features to a 31-feature baseline to detect recent malicious PDF files. A sample of the feature data is publicly available as MalPDF-EFS.',
    link: { label: 'View dataset', href: '/publications/#datasets' },
    keywords: ['Malicious PDF', 'Temporal Analysis', 'Feature Engineering', 'Machine Learning'],
  },
  {
    id: 'network-traffic',
    index: '02',
    title: 'Malicious Network Traffic Detection',
    short:
      'Deep learning-based network intrusion detection using image representations of traffic features.',
    description:
      'This work applies deep learning to network intrusion detection. In a paper published in Applied Sciences, we converted traffic features into images for a CNN classifier, used label encoding and information gain to reduce the feature dimensions, and evaluated the method on the NSL-KDD dataset.',
    keywords: ['Intrusion Detection', 'CNN', 'Feature Selection', 'NSL-KDD'],
  },
  {
    id: 'llm-malware-detection',
    index: '03',
    title: 'LLM-based Detection of Non-executable Malware',
    short:
      'Applying large language models to the detection of malicious non-executable files. A direction I plan to pursue.',
    description:
      'I plan to study whether large language models can help detect malicious non-executable files by using the text, scripts, and URLs they contain together with structural features. Starting from PDF, I am interested in extending this to other document formats such as HWP/HWPX and Office files, and in the interpretability and robustness of the resulting detectors.',
    keywords: ['Large Language Models', 'Non-executable Malware', 'Document Formats', 'Interpretability'],
  },
  {
    id: 'agent-behavior',
    index: '04',
    title: 'Document-induced Anomalous Behavior in AI Agents',
    short:
      'Detecting abnormal agent behavior caused by the documents an AI agent reads. A direction I plan to pursue.',
    description:
      'AI agents read external documents and call tools based on what they contain, so instructions hidden in a document can change what an agent does. I plan to study how to detect such behavior, including indirect prompt injection carried in documents and anomalies in tool-call traces.',
    keywords: ['AI Agent Security', 'Indirect Prompt Injection', 'Tool-call Traces', 'Anomaly Detection'],
  },
];
