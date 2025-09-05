# Local Community Events Platform

A modern React-based web application for discovering and joining local community events. Built as a Frontend Developer Intern Task demonstration.

![Local Community Events](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Local+Community+Events+Platform)

## 🌟 Features

### Core Functionality
- **Event Discovery**: Browse a curated list of local community events
- **Advanced Filtering**: Filter events by type, location, and date
- **Search Functionality**: Search events by title, description, or host
- **Event Details**: Comprehensive event information with RSVP functionality
- **RSVP System**: Join events with confirmation modal
- **Create Events**: Host your own community events with form validation
- **Responsive Design**: Mobile-first approach that works on all devices

### User Experience
- **Modern UI**: Clean, intuitive interface with gradient designs
- **Real-time Updates**: Dynamic filtering and search results
- **Persistent Storage**: RSVP status and user-created events saved locally
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Accessibility**: Proper contrast, semantic markup, and keyboard navigation

## 🛠 Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **State Management**: Context API
- **UI Components**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)
- **Data**: Mock JSON API with localStorage persistence

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd local-community-events
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Build for Production

```bash
pnpm run build
```

## 📱 Application Structure

### Pages
- **Home (`/`)**: Event listing with search and filters
- **Event Detail (`/event/:id`)**: Individual event information and RSVP
- **Create Event (`/create`)**: Form to host new events
- **404 Page**: Custom not found page

### Key Components
- **EventCard**: Reusable event display component
- **SearchFilters**: Advanced filtering and search functionality
- **EventsContext**: Global state management for events and RSVPs

### Data Structure
Events follow this structure:
```json
{
  "id": 1,
  "title": "Community Yoga Session",
  "type": "Fitness",
  "date": "2025-08-20",
  "location": "Bangalore",
  "host": "Yoga with Anu",
  "description": "Join us for a peaceful yoga session in Cubbon Park."
}
```

## 🎯 Key Features Implemented

### 1. Event Listing & Discovery
- Grid layout with responsive design
- Pagination for better performance
- Event statistics dashboard
- Category-based organization

### 2. Search & Filter System
- Real-time search across title, description, and host
- Multi-criteria filtering (type, location, date)
- Clear all filters functionality
- Dynamic filter options based on available data

### 3. Event Details & RSVP
- Comprehensive event information display
- One-click RSVP functionality
- RSVP status persistence
- Confirmation modals with smooth animations
- Social sharing capabilities

### 4. Event Creation
- Comprehensive form with validation
- Real-time error feedback
- Rich input types (date picker, dropdowns)
- Form submission with loading states
- Success/error handling

### 5. State Management
- Context API for global state
- localStorage integration for persistence
- Optimistic UI updates
- Error boundary handling

## 🎨 Design Highlights

- **Modern Gradient Design**: Eye-catching gradients throughout the interface
- **Card-based Layout**: Clean, organized information display
- **Interactive Elements**: Hover effects and micro-animations
- **Responsive Grid**: Adapts from mobile to desktop seamlessly
- **Consistent Typography**: Clear hierarchy and readability
- **Accessible Colors**: High contrast ratios for better accessibility

## 🔧 Development Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview

# Lint code
pnpm run lint

# Type check
pnpm run type-check
```

## 📦 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── EventCard.tsx    # Event display component
│   └── SearchFilters.tsx # Search and filter component
├── contexts/
│   └── EventsContext.tsx # Global state management
├── pages/
│   ├── Index.tsx        # Home page
│   ├── EventDetail.tsx  # Event detail page
│   ├── CreateEvent.tsx  # Create event form
│   └── NotFound.tsx     # 404 page
├── lib/
│   └── utils.ts         # Utility functions
└── App.tsx              # Main app component
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Assignment Requirements Met

✅ **React-based application** with modern hooks and patterns  
✅ **React Router** for navigation between pages  
✅ **State Management** using Context API  
✅ **TailwindCSS** for responsive styling  
✅ **Mobile-first** responsive design  
✅ **Event listing** with grid layout and pagination  
✅ **Search & Filter** functionality with multiple criteria  
✅ **Event detail pages** with comprehensive information  
✅ **RSVP system** with confirmation and persistence  
✅ **Create event form** with validation (bonus feature)  
✅ **Reusable components** throughout the application  
✅ **Clean UI** with modern design principles  

## 🚀 Deployment

This application is ready for deployment on platforms like:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 👨‍💻 Developer

Built with ❤️ for the Frontend Developer Intern Task

---

**Note**: This is a demonstration project showcasing modern React development practices, responsive design, and user experience principles. The application uses mock data and localStorage for persistence.
