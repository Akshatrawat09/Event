export interface Registration {
  id: string;
  eventId: number;
  fullName: string;
  email: string;
  phone: string;
  emergencyContact: string;
  dietaryRestrictions: string;
  registrationDate: string;
  ticketId: string;
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  emergencyContact: string;
  dietaryRestrictions: string;
}