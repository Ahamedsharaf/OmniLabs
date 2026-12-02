export const inquiryServices = {
  creative: 'AI Creative & Marketing',
  agents: 'AI Agents & Automation',
  software: 'Applications & Business Software',
};

export type Inquiry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  details: string;
};

export type InquiryPage = {
  items: Inquiry[];
  next: string | null;
};
