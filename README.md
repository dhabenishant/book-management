# Book Management System - Frontend

Next.js 14 frontend for the Book Management System with TypeScript, Tailwind CSS, and dark mode support.

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Backend API running on `http://localhost:8000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env.local
# Edit .env.local if needed (default points to localhost:8000)
```

3. Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Features

- **Authentication**: User registration and login with JWT
- **Book Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Search & Filter**: Search books by title, filter by category
- **Sorting**: Sort by price or published date
- **Pagination**: Navigate through book lists
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile-friendly interface
- **Toast Notifications**: User feedback for actions

## Pages

- **Login** - `/auth/login` - User login
- **Register** - `/auth/register` - Create new account
- **Dashboard** - `/dashboard` - Welcome page with quick links
- **Books List** - `/books` - Browse all books with filters
- **Book Details** - `/books/:id` - View book information
- **Add Book** - `/books/new` - Create new book
- **Edit Book** - `/books/:id/edit` - Update book information

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form
- **State Management**: Zustand
- **API Client**: Axios
- **Toast Notifications**: Sonner
- **Icons**: Lucide React

## Project Structure

```
app/
├── auth/          # Authentication pages
├── dashboard/     # Dashboard page
├── books/         # Book management pages
└── client-layout.tsx  # Client-side layout wrapper

components/
├── Navbar.tsx     # Top navigation
├── Sidebar.tsx    # Side navigation
├── BookCard.tsx   # Book card component
└── BookForm.tsx   # Reusable form for adding/editing

lib/
├── api.ts         # API client with axios
├── store.ts       # Auth state (Zustand)
└── theme.ts       # Dark mode state (Zustand)

types/
└── index.ts       # TypeScript types
```

## Dark Mode

The application includes a dark mode toggle in the navbar. Your preference is saved to localStorage and persists across sessions.

## Form Validation

All forms include client-side and server-side validation:
- Email must be valid
- Passwords must be at least 8 characters
- ISBN must be at least 10 characters
- Required fields are validated
