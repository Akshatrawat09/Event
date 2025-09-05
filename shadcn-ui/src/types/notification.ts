export interface Notification {
  id: string;
  type: 'registration' | 'payment' | 'event_update' | 'reminder';
  title: string;
  message: string;
  eventId: number;
  userId?: string;
  organizerId: string;
  isRead: boolean;
  createdAt: string;
  data?: any;
}

export interface NotificationPreferences {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  registrationAlerts: boolean;
  paymentAlerts: boolean;
  eventUpdates: boolean;
}