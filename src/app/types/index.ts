export interface Opportunity {
  id: number;
  category: string;
  title: string;
  location: string;
  duration: string;
  pay: string;
  image: string;
}

export interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  interests: string;
}

export interface FormStatus {
  show: boolean;
  type: 'success' | 'error' | '';
  message: string;
}

export type FormType = 'volunteer' | 'organizer' | 'contact' | null;

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  number: string;
  label: string;
}