import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus, Calendar, Users, MapPin, Ticket } from 'lucide-react';
import { useEvents } from '@/contexts/EventsContext';
import EventCard from '@/components/EventCard';
import SearchFilters from '@/components/SearchFilters';

const EVENTS_PER_PAGE = 6;

export default function Index() {
  const { getFilteredEvents, getUserRegistrations } = useEvents();
  const [currentPage, setCurrentPage] = useState(1);
  
  const filteredEvents = getFilteredEvents();
  const userRegistrations = getUserRegistrations();
  const totalPages = Math.ceil(filteredEvents.length / EVENTS_PER_PAGE);
  const startIndex = (currentPage - 1) * EVENTS_PER_PAGE;
  const paginatedEvents = filteredEvents.slice(startIndex, startIndex + EVENTS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Local Community Events
              </h1>
              <p className="text-gray-600 mt-1">Discover and join amazing events in your community</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              {userRegistrations.length > 0 && (
                <Link to="/my-registrations">
                  <Button variant="outline" className="w-full sm:w-auto">
                    <Ticket className="h-4 w-4 mr-2" />
                    My Registrations ({userRegistrations.length})
                  </Button>
                </Link>
              )}
              <Link to="/create-event">
                <Button className="w-full sm:w-auto bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Event
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <SearchFilters />

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{filteredEvents.length}</p>
                <p className="text-gray-600">Available Events</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{userRegistrations.length}</p>
                <p className="text-gray-600">Your Registrations</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center gap-3">
              <MapPin className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {[...new Set(filteredEvents.map(e => e.location))].length}
                </p>
                <p className="text-gray-600">Cities Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        {paginatedEvents.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {paginatedEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                
                <div className="flex gap-1">
                  {[...Array(totalPages)].map((_, index) => {
                    const page = index + 1;
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(page)}
                        className={currentPage === page ? "bg-blue-600 text-white" : ""}
                      >
                        {page}
                      </Button>
                    );
                  })}
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 max-w-md mx-auto">
              <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Events Found</h3>
              <p className="text-gray-600 mb-4">
                No events match your current search criteria. Try adjusting your filters or search terms.
              </p>
              <Button
                onClick={() => {
                  // Reset all filters - you'll need to implement this in context
                  window.location.reload();
                }}
                variant="outline"
              >
                Clear All Filters
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}