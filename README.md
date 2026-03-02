# Motokroy.complex - Premium Car Auction Platform

A sophisticated, luxury-focused car auction marketplace built with Next.js, TypeScript, and Tailwind CSS. This platform allows admins to publish premium vehicle auctions while buyers can browse, bid, and communicate with sellers.

## 🎨 Design & Branding

### Color Scheme
- **Primary Dark**: `#1a1a1a` (Luxury Dark)
- **Secondary Dark**: `#0a0a0a` (Pure Black)
- **Accent**: `#FFD700` (Luxury Gold)
- **Secondary Accent**: `#FFC107` (Bright Yellow)
- **Text**: `#f5f5f5` (Luxury White)

### Typography
- **Headers**: Playfair Display (serif)
- **Body**: Poppins (sans-serif)

## 📋 Features

### For Buyers/Visitors
- ✅ Browse premium vehicle auctions with advanced filtering
- ✅ View detailed auction information with image galleries
- ✅ Save favorite listings to wishlist
- ✅ Message sellers directly through platform
- ✅ View auction countdown and bid history
- ✅ Responsive design for all devices

### For Admins (Sellers)
- ✅ **Admin Dashboard** with real-time statistics
- ✅ **Create Auctions** with comprehensive vehicle details
- ✅ **Manage Auctions** - view and edit active listings
- ✅ **Message Management** - communicate with interested buyers
- ✅ Image upload and gallery management
- ✅ Auction duration and pricing controls

### General Features
- ✅ Beautiful luxury-focused UI/UX
- ✅ Search and filter functionality
- ✅ Real-time messaging system
- ✅ Responsive mobile design
- ✅ Professional typography and spacing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern web browser

### Installation

1. **Clone the repository** (or use existing project)
   ```bash
   cd motokroy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with Header/Footer
│   ├── page.tsx                # Home page
│   ├── browse/                 # Browse all auctions
│   ├── auction/[id]/           # Auction detail pages
│   ├── messages/               # Buyer messages
│   ├── about/                  # About page
│   ├── contact/                # Contact page
│   ├── auth/
│   │   └── login/              # Admin login
│   └── admin/                  # Admin area
│       ├── layout.tsx          # Admin layout with sidebar
│       ├── page.tsx            # Dashboard
│       ├── create/             # Create auction
│       ├── auctions/           # Manage auctions
│       └── messages/           # Admin messages
├── components/
│   ├── Header.tsx              # Main navigation
│   ├── Footer.tsx              # Footer
│   ├── Hero.tsx                # Homepage hero section
│   ├── FeaturedAuctions.tsx     # Featured listings grid
│   ├── SearchSection.tsx        # Search bar with filters
│   ├── About.tsx               # About section
│   ├── CTA.tsx                 # Call to action
│   ├── BrowseClient.tsx         # Browse page with filtering
│   ├── AuctionDetailClient.tsx  # Auction detail view
│   ├── AdminSidebar.tsx        # Admin navigation
│   ├── BuyerMessagesClient.tsx # Buyer messaging
│   └── ... other components
├── globals.css                 # Global styles & Tailwind
└── app/layout.tsx              # Root layout

```

## 🎯 Key Pages

### Public Pages
- **Home** (`/`) - Hero, featured auctions, about section
- **Browse** (`/browse`) - Full auction catalog with filtering
- **Auction Detail** (`/auction/[id]`) - Full vehicle details and messaging
- **About** (`/about`) - Company information
- **Contact** (`/contact`) - Contact form and info
- **Messages** (`/messages`) - Buyer conversations with sellers

### Admin Pages (Protected)
- **Dashboard** (`/admin`) - Overview of statistics and activity
- **Create Auction** (`/admin/create`) - Publish new vehicles
- **Manage Auctions** (`/admin/auctions`) - Edit/delete listings
- **Messages** (`/admin/messages`) - Respond to buyer inquiries
- **Login** (`/auth/login`) - Admin authentication

## 🎨 Customization

### Adding More Features
1. **Authentication**: Integrate with auth provider (NextAuth, Firebase, etc.)
2. **Database**: Connect to MongoDB, PostgreSQL, or Firebase
3. **Payments**: Add Stripe or PayPal integration
4. **Real-time Features**: Implement WebSocket with Socket.io for live bidding
5. **Email Notifications**: Setup email service with SendGrid or Mailgun

### Modifying Branding
- Edit colors in `tailwind.config.ts`
- Update fonts in `globals.css`
- Modify logo in `Header.tsx` and `AdminSidebar.tsx`

### Changing Mock Data
- Mock auction data is in `FeaturedAuctions.tsx`, `BrowseClient.tsx`
- Update with real API calls when backend is ready

## 🔐 Security Considerations

Before deploying to production:
- [ ] Implement proper authentication system
- [ ] Add authorization checks for admin routes
- [ ] Validate and sanitize all user inputs
- [ ] Setup HTTPS/SSL
- [ ] Implement rate limiting
- [ ] Add CSRF protection
- [ ] Use environment variables for secrets
- [ ] Implement image scanning/validation

## 📱 Responsive Design

The site is fully responsive with breakpoints for:
- Mobile: 320px+
- Tablet: 768px+ (md)
- Desktop: 1024px+ (lg)
- Wide: 1280px+ (xl)

## 🎓 Technologies Used

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Icons**: React Icons (Feather)
- **State Management**: Zustand (ready to integrate)
- **HTTP Client**: Axios (ready to integrate)
- **Date Handling**: date-fns

## 🚦 Development Workflow

1. Make changes to components or pages
2. Server auto-reloads at `localhost:3000`
3. Check console for errors
4. Test responsive design with browser devtools
5. Build for deployment: `npm run build`

## 📞 Support & Contact

- **Email**: hello@motokroy.com
- **Phone**: +1 (234) 567-8900
- **Address**: Luxury Plaza, Premium City

## 📄 License

This project is proprietary to Motokroy.complex. All rights reserved.

---

**Built with passion for luxury automotive excellence** ✨

## 🚀 Deploying to Vercel

Follow these steps to deploy Motokroy.complex to Vercel:

1. Create a Git repository and push this project to GitHub, GitLab, or Bitbucket.
2. Sign in to https://vercel.com and click **New Project** → Import your repository.
3. Vercel auto-detects Next.js. Use the defaults or ensure:

   - Build Command: `npm run build`
   - Output Directory: (leave blank)

4. In Project Settings → Environment Variables, add production values for variables from `.env.local.example` (e.g. `NEXT_PUBLIC_API_URL`, `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, etc.).
5. Deploy. Vercel will run `npm install` and `npm run build`, then publish your site.

Notes:
- `vercel.json` is included to ensure Vercel uses the Next.js builder.
- For image uploads or storage, configure external storage (S3/Cloudinary) and add those secrets to Vercel.
- Set preview and production environment variables separately in the Vercel dashboard.

