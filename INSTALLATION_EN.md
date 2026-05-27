# PharmaHub - Installation Guide

## Requirements

- Node.js 18 or higher
- npm or yarn package manager
- Git (optional)

## Installation Steps

### Step 1: Download the Project

```bash
# If downloaded as ZIP
unzip pharmacy-marketplace.zip
cd pharmacy-marketplace
```

### Step 2: Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

### Step 3: Run the Development Server

```bash
# Start development server
npm run dev
# or
yarn dev
```

**Result**: Open [http://localhost:3000](http://localhost:3000) in your browser

### Step 4: Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
pharmacy-marketplace/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── medicines/         # Medicines listing
│   ├── medicine/[id]/     # Product detail pages
│   ├── cart/              # Shopping cart
│   ├── contact/           # Contact page
│   ├── categories/[name]/ # Category pages
│   └── brands/            # Brands page
│
├── components/            # React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   ├── HeroSection.tsx
│   ├── MedicineCard.tsx
│   ├── MedicinesSection.tsx
│   └── CategoriesSection.tsx
│
├── store/                 # Zustand state management
│   └── medicines.ts       # App state
│
├── data/                  # Mock data
│   └── medicines.ts       # Medicines database
│
├── styles/                # CSS files
│   └── globals.css        # Global styles
│
├── public/                # Static assets
│
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── next.config.js         # Next.js configuration
```

## Key Features

✨ **Premium Design**
- Glassmorphism effects
- Framer Motion animations
- Dark/Light theme
- Fully responsive

💊 **Medicine Catalog**
- 50K+ medicines
- Advanced filtering
- Price comparison
- Detailed product pages

🛒 **Shopping Features**
- Add to cart
- Favorites/Wishlist
- Real-time updates
- Responsive cart

🌍 **Multi-Language Support**
- Russian (RU)
- English (EN)
- Uzbek (UZ)

## Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: '#0ea5e9',      // Primary color
  accent: '#f97316',       // Accent color
}
```

### Add More Medicines

Edit `/data/medicines.ts`:

```typescript
export const MEDICINES_DATA: Medicine[] = [
  {
    id: '100',
    name: 'Medicine Name',
    brand: 'Brand Name',
    category: 'Category',
    price: 100000,
    // ... other properties
  },
];
```

### Connect to API

Update `/store/medicines.ts` to use real API:

```typescript
// Replace mock data with API call
const response = await fetch('https://your-api.com/medicines');
const data = await response.json();
```

## Pages and Routes

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero section |
| Medicines | `/medicines` | All medicines with filters |
| Product | `/medicine/[id]` | Product details |
| Cart | `/cart` | Shopping cart |
| Brands | `/brands` | Pharmaceutical brands |
| Categories | `/categories/[name]` | Medicines by category |
| Contact | `/contact` | Contact information |

## Technologies Used

- **React 18** - UI library
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Zustand** - State management
- **Lucide React** - Icon library

## Key Components

### Navbar
- Sticky positioning with blur effect
- Language switcher (RU/EN/UZ)
- Theme toggle (Dark/Light)
- Mobile responsive menu
- Cart counter

### Product Cards
- Glassmorphic design
- Smooth hover animations
- Price display with discounts
- Stock indicators
- Quick action buttons

### Responsive Design
- Mobile-first approach
- Tablet optimized
- Desktop enhancements
- Touch-friendly interface

## Troubleshooting

If you encounter issues:

```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Next.js cache
rm -rf .next

# Restart dev server
npm run dev

# Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
```

## Performance Tips

1. **Image Optimization**: Replace Unsplash images with your CDN
2. **API Integration**: Connect to real backend API
3. **Database**: Add Firebase or MongoDB
4. **Authentication**: Implement NextAuth.js
5. **Payment Gateway**: Add Stripe/Payme integration
6. **Caching**: Implement React Query
7. **SEO**: Add meta tags and structured data

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import project
4. Click Deploy

### Other Options
- Netlify
- Railway.app
- Render
- AWS Amplify

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=https://your-api.com
NEXT_PUBLIC_STRIPE_KEY=your_stripe_key
```

## Further Customization

### Add Payment Integration
- Stripe
- Payme
- Click
- Google Pay
- Apple Pay

### Add User Features
- Authentication
- User profiles
- Order history
- Reviews and ratings
- Wishlist

### Admin Features
- Product management
- Order management
- User management
- Analytics dashboard
- Sales reports

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Use freely for personal or commercial projects

## Support

For issues or questions:
- Email: support@pharmahub.com
- GitHub: Create an issue
- Twitter: @PharmaHub

---

**PharmaHub** - Your trusted premium medicine marketplace
