# PharmaHub - Premium Medicine Marketplace

A modern, high-end pharmacy marketplace platform built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

✨ **Premium Design**
- Glassmorphism effects
- Smooth animations with Framer Motion
- Dark/Light mode support
- Responsive design for all devices

💊 **Medicine Catalog**
- 50K+ medicines from budget to luxury brands
- Advanced filtering and sorting
- Price comparison tools
- Detailed product pages

🛒 **Shopping Features**
- Add to cart functionality
- Favorites/Wishlist
- Real-time cart updates
- Responsive shopping cart

🌍 **Multi-language Support**
- Russian (RU)
- English (EN)
- Uzbek (UZ)

📊 **Smart Features**
- Category-based browsing
- Price range filters
- Brand filtering
- Real-time search
- Stock status indication

## Tech Stack

- **Frontend**: React 18 + Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Extract the project folder
2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
pharmacy-marketplace/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── medicines/
│   │   └── page.tsx
│   ├── medicine/
│   │   └── [id]/
│   │       └── page.tsx
│   ├── cart/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   ├── HeroSection.tsx
│   ├── MedicineCard.tsx
│   ├── MedicinesSection.tsx
│   └── CategoriesSection.tsx
├── store/
│   └── medicines.ts
├── data/
│   └── medicines.ts
├── styles/
│   └── globals.css
└── public/
```

## Pages

- **Home** (`/`) - Landing page with hero section, categories, and featured medicines
- **Medicines** (`/medicines`) - Full medicine catalog with filters and sorting
- **Medicine Detail** (`/medicine/[id]`) - Detailed product page with specifications
- **Cart** (`/cart`) - Shopping cart with order summary
- **Contact** (`/contact`) - Contact information and contact form

## Features in Detail

### Medicine Catalog
- Browse 50K+ medicines
- Filter by category, price, brand
- Sort by price, rating, discount
- Real-time stock status

### Product Pages
- High-quality product images
- Detailed specifications
- Customer ratings and reviews
- Related products
- Add to cart with quantity selector

### Shopping Cart
- Add/remove items
- Adjust quantities
- Real-time price calculation
- Tax calculation
- Order summary

### User Experience
- Smooth animations
- Loading states
- Responsive design
- Dark/Light theme
- Multi-language support

## Customization

### Colors
Edit `tailwind.config.js` to customize colors:
```javascript
colors: {
  primary: '#0ea5e9',
  accent: '#f97316',
}
```

### Data
Modify `/data/medicines.ts` to add more medicines or categories.

### API Integration
Update `/store/medicines.ts` to connect with backend API instead of mock data.

## Building for Production

```bash
npm run build
npm start
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Image optimization with Next.js Image component
- Lazy loading
- Code splitting
- Optimized animations
- Responsive image sizes

## Future Enhancements

- User authentication
- Payment integration (Stripe, Payme, Click)
- User reviews and ratings
- Order tracking
- Admin dashboard
- Live chat support
- Push notifications
- PWA support

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For questions or issues, please contact support@pharmahub.com

---

**PharmaHub** - Your trusted premium medicine marketplace
