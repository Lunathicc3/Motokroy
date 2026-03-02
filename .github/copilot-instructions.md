# Motokroy.complex - Next.js Project Copilot Instructions

## Project Overview
This is a premium car auction marketplace built with Next.js 15, TypeScript, and Tailwind CSS. The platform features a luxury brand aesthetic with black and gold colors, allowing admins to publish car auctions while buyers browse and communicate with sellers.

## Technology Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3 with custom theme
- **UI Components**: React with Feather Icons (react-icons)
- **Package Manager**: npm

## Project Structure
```
src/
├── app/                    # Next.js App Router
├── components/             # Reusable React components
└── globals.css             # Global Tailwind CSS

Public Pages:
- / (home)
- /browse (auctions)
- /auction/[id] (detail)
- /about
- /contact
- /messages
- /auth/login

Admin Pages:
- /admin (dashboard)
- /admin/create (publish auction)
- /admin/auctions (manage listings)
- /admin/messages (buyer communications)
```

## Key Features
✓ Browse auctions with advanced filtering
✓ Admin dashboard for publishing vehicles
✓ Messaging system between buyers and sellers
✓ Responsive mobile-first design
✓ Luxury UI with black and gold branding
✓ Image galleries for vehicle listings
✓ Real-time auction details

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Development Server
```bash
npm run dev
```
Visit http://localhost:3000

### 3. Build for Production
```bash
npm run build
npm start
```

### 4. Environment Setup
Copy `.env.local.example` to `.env.local` and add your configuration values

## Development Guidelines

### Adding New Pages
1. Create file in `src/app/` following Next.js conventions
2. Use TypeScript interfaces for props
3. Mark client components with "use client"
4. Follow luxury design theme

### Component Patterns
- Server components by default
- Client components for interactivity
- Use Tailwind classes for styling
- Follow existing naming conventions

### Styling
- Custom Tailwind themes in `tailwind.config.ts`
- Global styles in `globals.css`
- Use luxury color variables: `luxury-dark`, `luxury-gold`, etc.
- Maintain consistent spacing and typography

## Common Tasks

### Creating an Admin Page
1. Add route under `/src/app/admin/`
2. Import `AdminSidebar` for navigation
3. Follow pattern from existing admin pages
4. Keep consistent styling with AdminSidebar

### Adding Components
1. Create in `/src/components/`
2. Use "use client" if needs interactivity
3. Export as default
4. Add TypeScript interfaces for props

### Styling New Elements
- Primary button: `btn-primary`
- Secondary button: `btn-secondary`
- Glass effect: `glass-effect`
- Card hover: `card-hover`

## Performance Tips
- Images use CSS background images (replace with Next.js Image when adding real data)
- Mock data embedded in components (migrate to API/Database)
- Minimal external dependencies
- Optimized Tailwind build

## Future Enhancements
- [ ] Backend API integration
- [ ] Authentication system
- [ ] Database connections
- [ ] Real-time bidding
- [ ] Payment processing
- [ ] Email notifications
- [ ] Analytics
- [ ] Admin user roles

## Deployment
Ready to deploy on:
- Vercel (recommended)
- Netlify
- AWS
- Traditional servers (Node.js compatible)

No additional configuration needed - uses standard Next.js setup.

## Notes for AI Assistant
- Maintain luxury brand aesthetic consistently
- Use mock data as placeholders - clearly mark for replacement
- Ensure TypeScript strict mode compliance
- Follow existing component patterns
- Keep admin area separate from public pages
- Responsive design is critical - test on mobile
- All color references should use Tailwind custom theme
