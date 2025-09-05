import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, Filter, X, DollarSign } from 'lucide-react';
import { useEvents } from '@/contexts/EventsContext';
import { motion } from 'framer-motion';

const SearchFilters: React.FC = () => {
  const {
    events,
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
  } = useEvents();

  const uniqueTypes = [...new Set(events.map(event => event.type))].sort();
  const uniqueLocations = [...new Set(events.map(event => event.location))].sort();
  const uniqueDates = [...new Set(events.map(event => event.date))].sort();

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedType('');
    setSelectedLocation('');
    setSelectedDate('');
    setSelectedPriceRange('');
  };

  const hasActiveFilters = searchTerm || selectedType || selectedLocation || selectedDate || selectedPriceRange;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 mb-8"
    >
      <div className="flex items-center gap-2 mb-6">
        <Search className="h-5 w-5 text-gray-500" />
        <h3 className="text-lg font-semibold text-gray-800">Search & Filter Events</h3>
        {hasActiveFilters && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="ml-auto text-gray-600 hover:text-gray-800 hover:bg-red-50 hover:border-red-200"
            >
              <X className="h-4 w-4 mr-1" />
              Clear All
            </Button>
          </motion.div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        {/* Type Filter */}
        <Select value={selectedType || undefined} onValueChange={(value) => setSelectedType(value || '')}>
          <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <SelectValue placeholder="Event Type" />
            </div>
          </SelectTrigger>
          <SelectContent>
            {uniqueTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Location Filter */}
        <Select value={selectedLocation || undefined} onValueChange={(value) => setSelectedLocation(value || '')}>
          <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            {uniqueLocations.map((location) => (
              <SelectItem key={location} value={location}>
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Date Filter */}
        <Select value={selectedDate || undefined} onValueChange={(value) => setSelectedDate(value || '')}>
          <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
            <SelectValue placeholder="Event Date" />
          </SelectTrigger>
          <SelectContent>
            {uniqueDates.map((date) => (
              <SelectItem key={date} value={date}>
                {new Date(date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Price Range Filter */}
        <Select value={selectedPriceRange || undefined} onValueChange={(value) => setSelectedPriceRange(value || '')}>
          <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-gray-400" />
              <SelectValue placeholder="Price Range" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="free">Free Events</SelectItem>
            <SelectItem value="under-25">Under $25</SelectItem>
            <SelectItem value="under-50">$25 - $50</SelectItem>
            <SelectItem value="over-50">Over $50</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </motion.div>
  );
};

export default SearchFilters;