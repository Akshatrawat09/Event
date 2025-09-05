import React, { useRef, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, Calendar, MapPin, User, Ticket } from 'lucide-react';
import { Event } from '@/contexts/EventsContext';
import { Registration } from '@/types/registration';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface DigitalTicketProps {
  event: Event;
  registration: Registration;
}

const DigitalTicket: React.FC<DigitalTicketProps> = ({ event, registration }) => {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  useEffect(() => {
    const generateQRCode = async () => {
      try {
        const qrData = JSON.stringify({
          ticketId: registration.ticketId,
          eventId: event.id,
          attendeeName: registration.fullName,
          email: registration.email,
        });
        
        const url = await QRCode.toDataURL(qrData, {
          width: 200,
          margin: 2,
          color: {
            dark: '#1f2937',
            light: '#ffffff',
          },
        });
        
        setQrCodeUrl(url);
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    };

    generateQRCode();
  }, [registration, event]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = () => {
    return '6:00 PM - 9:00 PM'; // Mock time since not in data
  };

  const downloadTicket = async (format: 'pdf' | 'image') => {
    if (!ticketRef.current) return;

    try {
      const canvas = await html2canvas(ticketRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
      });

      if (format === 'image') {
        const link = document.createElement('a');
        link.download = `ticket-${event.title.replace(/\s+/g, '-').toLowerCase()}.png`;
        link.href = canvas.toDataURL();
        link.click();
      } else {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'mm',
          format: 'a4',
        });
        
        const imgWidth = 297;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
        pdf.save(`ticket-${event.title.replace(/\s+/g, '-').toLowerCase()}.pdf`);
      }
    } catch (error) {
      console.error('Error downloading ticket:', error);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Your Digital Ticket</h3>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadTicket('image')}
            className="text-sm"
          >
            <Download className="h-4 w-4 mr-1" />
            PNG
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadTicket('pdf')}
            className="text-sm"
          >
            <Download className="h-4 w-4 mr-1" />
            PDF
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div
          ref={ticketRef}
          className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-8 text-white relative"
        >
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-20 h-20 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-4 right-4 w-16 h-16 border-2 border-white rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white rounded-full"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Event Info */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Ticket className="h-6 w-6" />
                <span className="text-sm font-medium opacity-90">EVENT TICKET</span>
              </div>

              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">{event.title}</h1>
                <p className="text-blue-100 text-lg">{event.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 mt-0.5 text-blue-200" />
                  <div>
                    <p className="font-semibold">{formatDate(event.date)}</p>
                    <p className="text-blue-200 text-sm">{formatTime()}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-0.5 text-blue-200" />
                  <div>
                    <p className="font-semibold">{event.location}</p>
                    <p className="text-blue-200 text-sm">Venue details in email</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 mt-0.5 text-blue-200" />
                  <div>
                    <p className="font-semibold">{registration.fullName}</p>
                    <p className="text-blue-200 text-sm">{registration.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Ticket className="h-5 w-5 mt-0.5 text-blue-200" />
                  <div>
                    <p className="font-semibold">Ticket ID</p>
                    <p className="text-blue-200 text-sm font-mono">{registration.ticketId}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-blue-400">
                <p className="text-sm text-blue-100">
                  Hosted by <span className="font-semibold">{event.host}</span>
                </p>
                <p className="text-xs text-blue-200 mt-1">
                  Registered on {new Date(registration.registrationDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="bg-white p-4 rounded-lg mb-4">
                {qrCodeUrl ? (
                  <img src={qrCodeUrl} alt="QR Code" className="w-32 h-32" />
                ) : (
                  <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-gray-500 text-sm">Loading QR...</span>
                  </div>
                )}
              </div>
              <p className="text-sm text-blue-100">
                Scan this QR code at the event for quick check-in
              </p>
            </div>
          </div>

          {/* Ticket Stub Perforation */}
          <div className="absolute right-0 top-0 bottom-0 w-8 flex flex-col justify-center items-center space-y-2">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="w-2 h-2 bg-white rounded-full opacity-50"></div>
            ))}
          </div>
        </div>
      </Card>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <strong>Important:</strong> Please save this ticket and bring it to the event. 
          You can show either the digital version or a printed copy for entry.
        </p>
      </div>
    </div>
  );
};

export default DigitalTicket;