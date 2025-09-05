import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Registration, RegistrationFormData } from '@/types/registration';
import { Event } from '@/types/event';
import { Notification } from '@/types/notification';
import { Payment } from '@/types/payment';

interface EventsContextType {
  events: Event[];
  registrations: Registration[];
  notifications: Notification[];
  payments: Payment[];
  searchTerm: string;
  selectedType: string;
  selectedLocation: string;
  selectedDate: string;
  selectedPriceRange: string;
  setSearchTerm: (term: string) => void;
  setSelectedType: (type: string) => void;
  setSelectedLocation: (location: string) => void;
  setSelectedDate: (date: string) => void;
  setSelectedPriceRange: (range: string) => void;
  registerForEvent: (eventId: number, formData: RegistrationFormData) => Promise<Registration>;
  addEvent: (event: Omit<Event, 'id'>) => void;
  getFilteredEvents: () => Event[];
  isRegistered: (eventId: number) => boolean;
  getEventRegistrations: (eventId: number) => Registration[];
  getUserRegistrations: () => Registration[];
  getRegistrationCount: (eventId: number) => number;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationAsRead: (notificationId: string) => void;
  clearAllNotifications: (organizerId: string) => void;
  addPayment: (payment: Payment) => void;
  getEventsByOrganizer: (organizerId: string) => Event[];
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export const useEvents = () => {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
};

interface EventsProviderProps {
  children: ReactNode;
}

export const EventsProvider: React.FC<EventsProviderProps> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('/data/events.json');
        const data = await response.json();
        
        // Transform events to include pricing and new fields
        const enhancedEvents = data.events.map((event: any, index: number) => ({
          ...event,
          price: index % 3 === 0 ? 0 : Math.floor(Math.random() * 50) + 10, // Mix of free and paid events
          currency: 'USD',
          organizerId: `org_${event.host.replace(/\s+/g, '_').toLowerCase()}`,
          tags: event.type ? [event.type.toLowerCase()] : [],
          imageUrl: `https://picsum.photos/400/300?random=${event.id}`,
        }));
        
        setEvents(enhancedEvents);
      } catch (error) {
        console.error('Failed to fetch events:', error);
      }
    };

    fetchEvents();

    // Load data from localStorage
    const savedRegistrations = localStorage.getItem('eventRegistrations');
    if (savedRegistrations) {
      setRegistrations(JSON.parse(savedRegistrations));
    }

    const savedNotifications = localStorage.getItem('eventNotifications');
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    }

    const savedPayments = localStorage.getItem('eventPayments');
    if (savedPayments) {
      setPayments(JSON.parse(savedPayments));
    }

    const savedUserEvents = localStorage.getItem('userEvents');
    if (savedUserEvents) {
      const userEvents = JSON.parse(savedUserEvents);
      setEvents(prev => [...prev, ...userEvents]);
    }
  }, []);

  const generateTicketId = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const registerForEvent = async (eventId: number, formData: RegistrationFormData): Promise<Registration> => {
    const registration: Registration = {
      id: Date.now().toString(),
      eventId,
      ...formData,
      registrationDate: new Date().toISOString(),
      ticketId: generateTicketId(),
    };

    const updatedRegistrations = [...registrations, registration];
    setRegistrations(updatedRegistrations);
    localStorage.setItem('eventRegistrations', JSON.stringify(updatedRegistrations));

    // Create notification for organizer
    const event = events.find(e => e.id === eventId);
    if (event) {
      const notification: Notification = {
        id: `notif_${Date.now()}`,
        type: 'registration',
        title: 'New Registration',
        message: `${formData.fullName} registered for ${event.title}`,
        eventId,
        organizerId: event.organizerId,
        isRead: false,
        createdAt: new Date().toISOString(),
        data: { registrationId: registration.id },
      };
      
      addNotification(notification);
    }

    return registration;
  };

  const addEvent = (eventData: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...eventData,
      id: Math.max(...events.map(e => e.id), 0) + 1,
    };
    
    setEvents(prev => [...prev, newEvent]);
    
    const userEvents = JSON.parse(localStorage.getItem('userEvents') || '[]');
    userEvents.push(newEvent);
    localStorage.setItem('userEvents', JSON.stringify(userEvents));
  };

  const getFilteredEvents = (): Event[] => {
    return events.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.host.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = !selectedType || event.type === selectedType;
      const matchesLocation = !selectedLocation || event.location === selectedLocation;
      const matchesDate = !selectedDate || event.date === selectedDate;
      
      let matchesPrice = true;
      if (selectedPriceRange) {
        switch (selectedPriceRange) {
          case 'free':
            matchesPrice = event.price === 0;
            break;
          case 'under-25':
            matchesPrice = event.price > 0 && event.price < 25;
            break;
          case 'under-50':
            matchesPrice = event.price >= 25 && event.price < 50;
            break;
          case 'over-50':
            matchesPrice = event.price >= 50;
            break;
        }
      }

      return matchesSearch && matchesType && matchesLocation && matchesDate && matchesPrice;
    });
  };

  const isRegistered = (eventId: number): boolean => {
    return registrations.some(reg => reg.eventId === eventId);
  };

  const getEventRegistrations = (eventId: number): Registration[] => {
    return registrations.filter(reg => reg.eventId === eventId);
  };

  const getUserRegistrations = (): Registration[] => {
    return registrations;
  };

  const getRegistrationCount = (eventId: number): number => {
    return registrations.filter(reg => reg.eventId === eventId).length;
  };

  const addNotification = (notificationData: Omit<Notification, 'id' | 'createdAt'>) => {
    const notification: Notification = {
      ...notificationData,
      id: `notif_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    const updatedNotifications = [notification, ...notifications];
    setNotifications(updatedNotifications);
    localStorage.setItem('eventNotifications', JSON.stringify(updatedNotifications));
  };

  const markNotificationAsRead = (notificationId: string) => {
    const updatedNotifications = notifications.map(n =>
      n.id === notificationId ? { ...n, isRead: true } : n
    );
    setNotifications(updatedNotifications);
    localStorage.setItem('eventNotifications', JSON.stringify(updatedNotifications));
  };

  const clearAllNotifications = (organizerId: string) => {
    const updatedNotifications = notifications.filter(n => n.organizerId !== organizerId);
    setNotifications(updatedNotifications);
    localStorage.setItem('eventNotifications', JSON.stringify(updatedNotifications));
  };

  const addPayment = (payment: Payment) => {
    const updatedPayments = [...payments, payment];
    setPayments(updatedPayments);
    localStorage.setItem('eventPayments', JSON.stringify(updatedPayments));
  };

  const getEventsByOrganizer = (organizerId: string): Event[] => {
    return events.filter(event => event.organizerId === organizerId);
  };

  const value: EventsContextType = {
    events,
    registrations,
    notifications,
    payments,
    searchTerm,
    selectedType,
    selectedLocation,
    selectedDate,
    selectedPriceRange,
    setSearchTerm,
    setSelectedType,
    setSelectedLocation,
    setSelectedDate,
    setSelectedPriceRange,
    registerForEvent,
    addEvent,
    getFilteredEvents,
    isRegistered,
    getEventRegistrations,
    getUserRegistrations,
    getRegistrationCount,
    addNotification,
    markNotificationAsRead,
    clearAllNotifications,
    addPayment,
    getEventsByOrganizer,
  };

  return (
    <EventsContext.Provider value={value}>
      {children}
    </EventsContext.Provider>
  );
};