# PharmaHub - O'rnatish Qo'llanmasi

## Talablar

- Node.js 18+ 
- npm yoki yarn
- Git

## O'rnatish Qadam-Bosqich

### 1. Loyihani O'z Kompyuteringizga Yuklab Oling

```bash
# Agar ZIP fayldan bo'lsa
unzip pharmacy-marketplace.zip
cd pharmacy-marketplace
```

### 2. Bòlimlar O'rnatish

```bash
# npm bilan
npm install

# yoki yarn bilan
yarn install
```

### 3. Dasturni Ishga Tushirish

```bash
# Ishlab-chiqarish rejimida
npm run dev
# yoki
yarn dev
```

**Natija**: Brauzeringizda [http://localhost:3000](http://localhost:3000) oching

### 4. Production uchun Build Qilish

```bash
npm run build
npm start
```

## Fayl Tuzilishi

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
│   └── medicines.ts       # Dorilar ma'lumotlari
│
├── styles/                # CSS
│   └── globals.css        # Global styles
│
├── public/                # Static files
│
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind CSS config
└── next.config.js         # Next.js config
```

## Asosiy Xususiyatlar

✨ **Premium Design**
- Glassmorphism effektlari
- Framer Motion animatsiyalari
- Dark/Light tema
- Responsive design

💊 **Dorilar Katalogi**
- 50K+ dorilar
- Filtrlash va sorting
- Qiymat muqayasasi
- Batafsil mahsulot sahifalari

🛒 **Savdo Xususiyatlari**
- Korzinkaga qo'shish
- Sevimli/Wishlist
- Real-time yangilanish
- Responsive korzinka

🌍 **Multi-til Qo'llab-quvvatlash**
- Русский (RU)
- English (EN)
- O'zbekcha (UZ)

## Customization

### Ranglarni O'zgartirish

`tailwind.config.js` ni tahrirlang:

```javascript
colors: {
  primary: '#0ea5e9',      // Asosiy rang
  accent: '#f97316',       // Accent rang
}
```

### Dorilarnima Qo'shish

`/data/medicines.ts` faylini tahrirlang va yangi dorilar qo'shing:

```typescript
export const MEDICINES_DATA: Medicine[] = [
  {
    id: '100',
    name: 'Yangi dori nomi',
    brand: 'Brand nomi',
    category: 'Category',
    price: 100000,
    // ... boshqa xususiyatlar
  },
];
```

### API bilan Bog'lash

`/store/medicines.ts` faylini tahrirlang va backend API bilan ulanish:

```typescript
// Mock data o'rniga API call qilish
const response = await fetch('https://your-api.com/medicines');
const data = await response.json();
```

## Pages va Routes

| Sahifa | Route | Tavsif |
|--------|-------|--------|
| Home | `/` | Bosh sahifa, hero, kategoriyalar |
| All Medicines | `/medicines` | Barcha dorilari ro'yxati, filtrlash |
| Product | `/medicine/[id]` | Mahsulot detallar |
| Cart | `/cart` | Savdo korzinkasi |
| Brands | `/brands` | Farmatsevtik brendlari |
| Categories | `/categories/[name]` | Kategoriya bo'yicha dorilari |
| Contact | `/contact` | Aloqaga chiqish |

## Texnologiyalar

- **React 18** - UI framework
- **Next.js 14** - Server-side rendering va routing
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animatsiyalar
- **Zustand** - State management
- **Lucide React** - Ikonalar

## Muhim Faydalar

### Navbar
- Sticky positioning
- Blur background effect
- Language switcher
- Theme toggle
- Mobile menu

### Cards
- Glassmorphism effect
- Hover animations
- Price comparison
- Stock indicator
- Quick actions

### Responsive
- Mobile-first approach
- Tablet optimization
- Desktop-optimized layout
- Touch-friendly buttons

## Debugging

Agar muammo bo'lsa:

```bash
# Package-larni o'chirish va qayta o'rnatish
rm -rf node_modules package-lock.json
npm install

# Dev server ni o'chirish va qayta boshlash
# Terminal: Ctrl+C
npm run dev

# Brauzer cache ni o'chirish (F12 > Application > Clear storage)
```

## Performance Tips

1. **Image Optimization**: Unsplash rasmlarini o'z CDN bilan almashtiring
2. **API Integration**: Real API bilan ulanish
3. **Database**: Firebase yoki MongoDB qo'shing
4. **Authentication**: NextAuth.js qo'shing
5. **Payment**: Stripe/Payme integratsiyasi

## Deployment

### Vercel (Recommended)
1. GitHub accountga push qiling
2. [vercel.com](https://vercel.com) ga o'ting
3. Loyihani import qiling
4. Deploy tugmasini bosing

### Other Options
- Netlify
- Railway
- Heroku
- AWS Amplify

## Support

Muammolar uchun [GitHub Issues](https://github.com) ga yozing yoki support@pharmahub.com ga yozing.

---

**PharmaHub** - Sizning ishonch degan premium dorilari marketplace
