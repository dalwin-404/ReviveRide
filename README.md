# ReviveRide

A modern, web-based car service management application built with React and Tailwind CSS.

## Features

- 📊 **Dashboard** - Overview of service metrics, recent requests, and quick actions
- 🔧 **Service Requests** - Manage all service bookings and appointments
- 🚗 **Vehicles** - Track and manage registered vehicles
- 👥 **Customers** - Customer relationship management
- 📅 **Calendar** - Visual calendar view of appointments
- ⚙️ **Settings** - Application configuration and preferences

## Tech Stack

- **React 18** - Functional components with hooks
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Modern icon library

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
ReviveRide/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Layout/          # Layout components (Sidebar, Header)
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   ├── Modal.jsx
│   │   └── ...
│   ├── pages/               # Page components
│   │   ├── Dashboard.jsx
│   │   ├── ServiceRequests.jsx
│   │   ├── Vehicles.jsx
│   │   ├── Customers.jsx
│   │   ├── Calendar.jsx
│   │   └── Settings.jsx
│   ├── data/                # Mock data
│   │   └── mockData.js
│   ├── utils/               # Utility functions
│   │   └── helpers.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

![ReviveRide Home](./src/assets/home.png)

## Design Principles

- **Mobile-First** - Responsive design starting from mobile devices
- **Reusable Components** - DRY principle with component reusability
- **Semantic HTML** - Accessible and SEO-friendly markup
- **Modern UI/UX** - Clean, automotive-inspired design
- **Well-Commented** - Comprehensive code documentation

## Features in Detail

### Dashboard

- Real-time statistics and metrics
- Recent service requests table
- Quick action buttons
- Today's schedule overview

### Service Requests

- Full CRUD operations
- Search and filter functionality
- Status and priority management
- Detailed service information

### Vehicles

- Vehicle registration and management
- Service history tracking
- Next service due dates
- Vehicle details (VIN, mileage, etc.)

### Customers

- Customer profiles
- Service history per customer
- Contact information management
- Customer statistics

### Calendar

- Monthly calendar view
- Appointment visualization
- Upcoming appointments list
- Easy navigation between months

## Mock Data

The application uses mock data stored in `src/data/mockData.js`. This includes:

- Service requests
- Vehicles
- Customers
- Dashboard statistics

All data is stored in component state and persists during the session.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for demonstration purposes.
