import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, User, Users, CheckCircle } from 'lucide-react';
import { Event } from '@/types/event';
import { useEvents } from '@/contexts/EventsContext';
import RegistrationForm from './RegistrationForm';
import { sendMockEmail } from '@/services/emailService';
import { RegistrationFormData } from '@/types/registration';
import { toast } from 'sonner';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const { registerForEvent, isRegistered, getRegistrationCount } = useEvents();
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const registered = isRegistered(event.id);
  const registrationCount = getRegistrationCount(event.id);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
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

  const handleRegistration = async (formData: RegistrationFormData) => {
    try {
      const registration = await registerForEvent(event.id, formData);
      
      // Send confirmation email
      await sendMockEmail(event, registration);
      
      toast.success('Registration successful! Check your email for confirmation and ticket.');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
      throw error;
    }
  };

  return (
    <>
      <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start mb-2">
            <Badge className={`${getTypeColor(event.type)} text-xs font-medium`}>
              {event.type}
            </Badge>
            {registered && (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Registered
              </Badge>
            )}
          </div>
          <CardTitle className="text-lg font-semibold line-clamp-2 group-hover:text-blue-600 transition-colors">
            {event.title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="pb-3">
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-500" />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-green-500" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-purple-500" />
              <span>{event.host}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-orange-500" />
              <span>{registrationCount} registered</span>
            </div>
          </div>
          <p className="text-sm text-gray-700 mt-3 line-clamp-2">
            {event.description}
          </p>
        </CardContent>
        
        <CardFooter className="pt-0 space-y-2">
          <Link to={`/event/${event.id}`} className="w-full">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
          
          {registered ? (
            <Button 
              disabled 
              className="w-full bg-green-600 text-white"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Registered
            </Button>
          ) : (
            <Button
              onClick={() => setShowRegistrationForm(true)}
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white"
            >
              Register Now
            </Button>
          )}
        </CardFooter>
      </Card>

      <RegistrationForm
        event={event}
        isOpen={showRegistrationForm}
        onClose={() => setShowRegistrationForm(false)}
        onSubmit={handleRegistration}
      />
    </>
  );
};

export default EventCard;