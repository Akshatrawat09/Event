import emailjs from '@emailjs/browser';
import { Event } from '@/types/event';
import { Registration } from '@/types/registration';

// EmailJS configuration - Replace with your actual EmailJS credentials
const SERVICE_ID = 'service_mgx_events'; // Your EmailJS service ID
const TEMPLATE_ID = 'template_registration'; // Your EmailJS template ID
const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'; // Your EmailJS public key

// Initialize EmailJS
export const initializeEmailJS = () => {
  emailjs.init(PUBLIC_KEY);
};

// Send registration confirmation email
export const sendRegistrationConfirmation = async (
  event: Event,
  registration: Registration
): Promise<boolean> => {
  try {
    const templateParams = {
      to_email: registration.email,
      to_name: registration.fullName,
      event_title: event.title,
      event_date: new Date(event.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      event_time: '6:00 PM - 9:00 PM',
      event_location: event.location,
      event_host: event.host,
      event_description: event.description,
      event_price: event.price === 0 ? 'Free' : `$${event.price}`,
      ticket_id: registration.ticketId,
      attendee_name: registration.fullName,
      attendee_email: registration.email,
      attendee_phone: registration.phone,
      emergency_contact: registration.emergencyContact,
      dietary_restrictions: registration.dietaryRestrictions || 'None specified',
      registration_date: new Date(registration.registrationDate).toLocaleDateString(),
      qr_data: JSON.stringify({
        ticketId: registration.ticketId,
        eventId: event.id,
        attendeeName: registration.fullName,
      }),
    };

    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
    
    if (response.status === 200) {
      console.log('Registration confirmation email sent successfully');
      return true;
    }
    
    throw new Error(`Email service returned status: ${response.status}`);
  } catch (error) {
    console.error('Failed to send registration confirmation email:', error);
    return false;
  }
};

// Send organizer notification email
export const sendOrganizerNotification = async (
  event: Event,
  registration: Registration,
  organizerEmail: string
): Promise<boolean> => {
  try {
    const templateParams = {
      to_email: organizerEmail,
      to_name: event.host,
      event_title: event.title,
      event_date: new Date(event.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      attendee_name: registration.fullName,
      attendee_email: registration.email,
      attendee_phone: registration.phone,
      registration_date: new Date(registration.registrationDate).toLocaleDateString(),
      ticket_id: registration.ticketId,
    };

    const response = await emailjs.send(SERVICE_ID, 'template_organizer_notification', templateParams);
    
    if (response.status === 200) {
      console.log('Organizer notification email sent successfully');
      return true;
    }
    
    throw new Error(`Email service returned status: ${response.status}`);
  } catch (error) {
    console.error('Failed to send organizer notification email:', error);
    return false;
  }
};

// Mock email service for demonstration when EmailJS is not configured
export const sendMockEmail = async (
  event: Event,
  registration: Registration
): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock email sent:', {
        to: registration.email,
        event: event.title,
        ticketId: registration.ticketId,
        price: event.price === 0 ? 'Free' : `$${event.price}`,
      });
      resolve(true);
    }, 1500);
  });
};

// Email template for registration confirmation
export const getEmailTemplate = (event: Event, registration: Registration) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Event Registration Confirmation</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .ticket { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #667eea; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Registration Confirmed! 🎉</h1>
          <p>You're all set for ${event.title}</p>
        </div>
        <div class="content">
          <h2>Event Details</h2>
          <div class="ticket">
            <h3>${event.title}</h3>
            <p><strong>Date:</strong> ${new Date(event.date).toLocaleDateString()}</p>
            <p><strong>Location:</strong> ${event.location}</p>
            <p><strong>Host:</strong> ${event.host}</p>
            <p><strong>Price:</strong> ${event.price === 0 ? 'Free' : `$${event.price}`}</p>
            <p><strong>Ticket ID:</strong> ${registration.ticketId}</p>
          </div>
          
          <h3>Your Registration Details</h3>
          <p><strong>Name:</strong> ${registration.fullName}</p>
          <p><strong>Email:</strong> ${registration.email}</p>
          <p><strong>Phone:</strong> ${registration.phone}</p>
          
          <a href="#" class="button">View Digital Ticket</a>
          
          <h3>What's Next?</h3>
          <ul>
            <li>Save this email for your records</li>
            <li>Add the event to your calendar</li>
            <li>Bring your digital ticket (QR code) to the event</li>
            <li>Arrive 15 minutes early for check-in</li>
          </ul>
        </div>
        <div class="footer">
          <p>Questions? Contact the organizer at ${event.host}</p>
          <p>Local Community Events Platform</p>
        </div>
      </div>
    </body>
    </html>
  `;
};