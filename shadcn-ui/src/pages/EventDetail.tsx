import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ArrowLeft, Calendar, MapPin, User, Share2, Clock, Users, CheckCircle } from 'lucide-react';
import { useEvents } from '@/contexts/EventsContext';
import RegistrationForm from '@/components/RegistrationForm';
import DigitalTicket from '@/components/DigitalTicket';
import { sendMockConfirmationEmail } from '@/services/emailService';
import { RegistrationFormData } from '@/types/registration';
import { toast } from 'sonner';

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const { events, registerForEvent, isRegistered, getRegistrationCount, getUserRegistrations } = useEvents();
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [showTicket, setShowTicket] = useState(false);
  
  const event = events.find(e => e.id === parseInt(id || '0'));
  
  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Event Not Found</h1>
          <p className="text-gray-600 mb-6">The event you're looking for doesn't exist.</p>
          <Link to="/">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Events
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const registered = isRegistered(event.id);
  const registrationCount = getRegistrationCount(event.id);
  const userRegistrations = getUserRegistrations();
  const userRegistration = userRegistrations.find(reg => reg.eventId === event.id);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      full: date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      time: '6:00 PM - 9:00 PM', // Mock time since it's not in the data
    };
  };

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'Fitness': 'bg-green-100 text-green-800',
      'Music': 'bg-purple-100 text-purple-800',
      'Workshop': 'bg-blue-100 text-blue-800',
      'Sports': 'bg-orange-100 text-orange-800',
      'Meetup': 'bg-yellow-100 text-yellow-800',
      'Social': 'bg-pink-100 text-pink-800',
      'Entertainment': 'bg-indigo-100 text-indigo-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const handleRegistration = async (formData: RegistrationFormData) => {
    try {
      const registration = await registerForEvent(event.id, formData);
      
      // Send confirmation email
      await sendMockConfirmationEmail(event, registration);
      
      toast.success('Registration successful! Check your email for confirmation and ticket.');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
      throw error;
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Event link copied to clipboard!');
    }
  };

  const dateInfo = formatDate(event.date);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-800">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Events
              </Button>
            </Link>
            <div className="flex gap-2">
              {registered && userRegistration && (
                <Button variant="outline" onClick={() => setShowTicket(true)}>
                  View Ticket
                </Button>
              )}
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Event Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={`${getTypeColor(event.type)} mb-0`}>
                    {event.type}
                  </Badge>
                  {registered && (
                    <Badge className="bg-green-100 text-green-800 mb-0">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Registered
                    </Badge>
                  )}
                </div>
                <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
                <p className="text-blue-100 text-lg">{event.description}</p>
              </div>
            </div>
          </div>

          {/* Event Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column - Event Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Details</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-blue-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">{dateInfo.full}</p>
                        <p className="text-gray-600">{dateInfo.time}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">{event.location}</p>
                        <p className="text-gray-600">Venue details will be shared upon registration</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <User className="h-5 w-5 text-purple-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Hosted by {event.host}</p>
                        <p className="text-gray-600">Event organizer</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-orange-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Duration: 3 hours</p>
                        <p className="text-gray-600">Approximate event length</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-indigo-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">{registrationCount} people registered</p>
                        <p className="text-gray-600">Join the community!</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">About This Event</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {event.description} This is a wonderful opportunity to connect with like-minded individuals 
                    in your community and participate in an engaging activity. Whether you're a beginner or 
                    experienced, everyone is welcome to join and make new connections.
                  </p>
                </div>
              </div>

              {/* Right Column - Registration Section */}
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {registered ? 'You\'re Registered!' : 'Join This Event'}
                  </h3>
                  
                  {registered ? (
                    <div className="text-center">
                      <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-4">
                        <CheckCircle className="h-6 w-6 mx-auto mb-2" />
                        <p className="font-medium">You're registered for this event!</p>
                        {userRegistration && (
                          <p className="text-sm mt-1">Ticket ID: {userRegistration.ticketId}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        {userRegistration && (
                          <Button
                            onClick={() => setShowTicket(true)}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                          >
                            View Digital Ticket
                          </Button>
                        )}
                        <Link to="/my-registrations" className="block">
                          <Button variant="outline" className="w-full">
                            View All My Registrations
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-gray-600 mb-4">
                        Ready to join? Register now to secure your spot and receive your digital ticket.
                      </p>
                      <Button
                        onClick={() => setShowRegistrationForm(true)}
                        className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white"
                      >
                        Register Now - It's Free!
                      </Button>
                    </div>
                  )}
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Current Registrations:</span>
                      <span className="font-medium">{registrationCount} people</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 mt-1">
                      <span>Spots remaining:</span>
                      <span className="font-medium text-green-600">Unlimited</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">What to Expect</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Meet new people in your community</li>
                    <li>• Engaging and fun activities</li>
                    <li>• Professional and friendly environment</li>
                    <li>• All skill levels welcome</li>
                    <li>• Digital ticket with QR code for easy check-in</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Registration Form Modal */}
      <RegistrationForm
        event={event}
        isOpen={showRegistrationForm}
        onClose={() => setShowRegistrationForm(false)}
        onSubmit={handleRegistration}
      />

      {/* Digital Ticket Modal */}
      {userRegistration && (
        <Dialog open={showTicket} onOpenChange={setShowTicket}>
          <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Your Digital Ticket</DialogTitle>
              <DialogDescription>
                Save this ticket and present it at the event for entry.
              </DialogDescription>
            </DialogHeader>
            <DigitalTicket event={event} registration={userRegistration} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}