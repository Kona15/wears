# WEARS - Premium Fashion E-Commerce Platform

A modern, full-stack e-commerce platform built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### Customer Storefront
- **Responsive Navigation**: Sticky header with search, category filtering, cart badge, and user profile
- **Hero Section**: Eye-catching hero with high-quality imagery and clear CTA
- **Featured Products**: Curated selection of premium products
- **New Arrivals**: Latest products with beautiful grid layout
- **Product Cards**: Elegant cards with hover effects, pricing, and stock information

### User Authentication
- Email/password authentication powered by Supabase
- Role-based access control (Customer/Admin)
- Protected routes for admin dashboard
- User profile management

### Shopping Experience
- Shopping cart with persistent storage
- Size and color selection
- Real-time stock tracking
- Responsive mobile-first design

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase (Auth + Database)
- **Database**: PostgreSQL with Row Level Security

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- A Supabase account and project

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Set up your Supabase project:
   - Create a new project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key (*tFq6QBt4-J3Qws)
   - Update `.env` file with your credentials (already configured)

3. Set up the database:
   - Open your Supabase SQL Editor
   - Copy and paste the contents of `database-setup.sql`
   - Run the SQL to create all tables, policies, and sample data

4. Start the development server:
```bash
npm run dev
```

## Database Schema

### Tables
- **profiles**: User profiles with role-based access (customer/admin)
- **products**: Product catalog with variants (sizes, colors)
- **orders**: Customer orders with shipping information
- **order_items**: Individual items within each order

### Security
All tables have Row Level Security (RLS) enabled:
- Customers can only access their own data
- Admins have full access to manage products and orders
- Products are publicly readable

## Project Structure

```
src/
├── components/          # React components
│   ├── Navigation.tsx   # Main navigation bar
│   ├── HomePage.tsx     # Homepage with hero and sections
│   └── ProductCard.tsx  # Reusable product card
├── contexts/            # React contexts
│   ├── AuthContext.tsx  # Authentication state and methods
│   └── CartContext.tsx  # Shopping cart management
├── lib/                 # Utilities and config
│   ├── supabase.ts      # Supabase client
│   └── database.types.ts # TypeScript database types
└── main.tsx            # App entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Design Features

- Clean, minimalist aesthetic with black, white, and slate grays
- Smooth hover effects and transitions
- Mobile-responsive with breakpoints for all screen sizes
- High-quality stock photography from Pexels
- Accessible navigation with clear visual hierarchy

## Next Steps

To complete the full e-commerce platform, you can add:

1. **Product Detail Pages**: Individual product pages with full details
2. **Category Filtering**: Filter products by category (Men/Women/Accessories)
3. **Search Functionality**: Full-text search across products
4. **Cart & Checkout**: Complete shopping cart and checkout flow
5. **Order Management**: User order history and order tracking
6. **Admin Dashboard**: Full admin panel for managing products and orders
7. **Payment Integration**: Connect with Stripe for payment processing

## Sample Data

The database setup includes 8 sample products across all categories to help you get started quickly. These include:
- Men's clothing (shirts, jackets, jeans)
- Women's clothing (dresses, blouses, coats)
- Accessories (handbags, belts)

All sample products include realistic pricing, stock levels, sizes, and colors.

## License

This project is for demonstration purposes.
