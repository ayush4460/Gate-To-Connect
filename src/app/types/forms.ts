export interface VolunteerFormData {
  name: string;
  email: string;
  phone: string;
  experience: string;
  availability: string;
}

export interface OrganizerFormData {
  organizationName: string;
  contactName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  volunteersNeeded: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}