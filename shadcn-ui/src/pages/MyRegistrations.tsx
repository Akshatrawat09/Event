import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, MapPin, User, Ticket, Mail, Phone } from 'lucide-react';
import { useEvents } from '@/contexts/EventsContext';
import DigitalTicket from '@/components/DigitalTicket';

export default function MyRegistrations() {
  const { events, getUserRegistrations } = useEvents();
  const userRegistrations = getUserRegistrations();

  const getEventById = (eventId: number) => {
    return events.find(event => event.id === eventId);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-800">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Events
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">My Registrations</h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {userRegistrations.length > 0 ? (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <p className="text-gray-600">
                You have registered for {userRegistrations.length} event{userRegistrations.length !== 1 ? 's' : ''}
              </p>
            </div>

            {userRegistrations.map((registration) => {
              const event = getEventById(registration.eventId);
              if (!event) return null;

              return (
                <Card key={registration.id} className="overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={`${getTypeColor(event.type)} text-xs font-medium`}>
                            {event.type}
                          </Badge>
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <Ticket className="h-3 w-3 mr-1" />
                            Registered
                          </Badge>
                        </div>
                        <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                          {event.title}
                        </CardTitle>
                        <p className="text-gray-600">{event.description}</p>
                      </div>
                      <Link to={`/event/${event.id}`}>
                        <Button variant="outline">View Event Details</Button>
                      </Link>
                    </div>
                  </CardHeader>

                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Event & Registration Info */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Information</h3>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <Calendar className="h-5 w-5 text-blue-500" />
                              <div>
                                <p className="font-medium text-gray-900">{formatDate(event.date)}</p>
                                <p className="text-gray-600 text-sm">6:00 PM - 9:00 PM</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <MapPin className="h-5 w-5 text-green-500" />
                              <div>
                                <p className="font-medium text-gray-900">{event.location}</p>
                                <p className="text-gray-600 text-sm">Venue details in confirmation email</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <User className="h-5 w-5 text-purple-500" />
                              <div>
                                <p className="font-medium text-gray-900">Hosted by {event.host}</p>
                                <p className="text-gray-600 text-sm">Event organizer</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Registration Details</h3>
                          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4 text-gray-500" />
                              <span className="text-sm"><strong>Name:</strong> {registration.fullName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4 text-gray-500" />
                              <span className="text-sm"><strong>Email:</strong> {registration.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-gray-500" />
                              <span className="text-sm"><strong>Phone:</strong> {registration.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Ticket className="h-4 w-4 text-gray-500" />
                              <span className="text-sm font-mono"><strong>Ticket ID:</strong> {registration.ticketId}</span>
                            </div>
                            {registration.dietaryRestrictions && (
                              <div className="pt-2 border-t border-gray-200">
                                <p className="text-sm"><strong>Special Requirements:</strong></p>
                                <p className="text-sm text-gray-600">{registration.dietaryRestrictions}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Digital Ticket */}
                      <div>
                        <DigitalTicket event={event} registration={registration} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 max-w-md mx-auto">
              <Ticket className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Registrations Yet</h3>
              <p className="text-gray-600 mb-4">
                You haven't registered for any events yet. Browse our events and register for ones that interest you.
              </p>
              <Link to="/">
                <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white">
                  Browse Events
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}