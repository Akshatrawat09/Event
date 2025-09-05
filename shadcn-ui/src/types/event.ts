export interface Event {
  id: number;
  title: string;
  type: string;
  date: string;
  location: string;
  host: string;
  description: string;
  price: number; // 0 for free events
  currency: string;
  organizerId: string;
  maxAttendees?: number;
  imageUrl?: string;
  tags: string[];
}

export interface EventFormData {
  title: string;
  type: string;
  date: string;
  location: string;
  host: string;
  description: string;
  price: number;
  currency: string;
  maxAttendees?: number;
  tags: string[];
}