export interface Scheme {
  id: string;
  title: string;
  overview: string;
  benefits: string[];
  eligibility: string;
  documents: string[];
  howToApply: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
}
