# 🗺️ MOTOKROY.COMPLEX - SITE MAP

## PUBLIC PAGES

```
┌─────────────────────────────────────┐
│         HOME (/)                    │
├─────────────────────────────────────┤
│ • Hero Section with CTA             │
│ • Featured Auctions Grid (6 items)  │
│ • Search Section                    │
│ • About Preview                     │
│ • Call to Action (Browse/Sell)      │
└─────────────────────────────────────┘
         ↓↓↓ Links to ↓↓↓
```

### Public Hub Pages

```
ABOUT (/about)              CONTACT (/contact)
├─ Our Story              ├─ Contact Form
├─ Our Values            ├─ Phone/Email/Address
├─ By the Numbers        └─ Embedded Contact Details
└─ CTA Buttons
```

### Auction Browsing

```
┌──────────────────────────────────────┐
│    BROWSE (/browse)                  │
├──────────────────────────────────────┤
│ LEFT SIDEBAR:                        │
│ • Price Range Filter                │
│ • Brand Filter                      │
│ • Condition Filter                  │
│ • Auction Status Filter             │
│                                      │
│ MAIN AREA:                          │
│ • Auction Cards Grid (3 columns)    │
│   Each showing:                     │
│   - Image with hover zoom           │
│   - Badges (Condition, Time left)  │
│   - Title, Mileage                  │
│   - Price, Bid count               │
│   - Buttons (Details, Message)      │
└──────────────────────────────────────┘
         ↓
```

### Auction Details

```
┌──────────────────────────────────────┐
│  AUCTION DETAIL (/auction/[id])      │
├──────────────────────────────────────┤
│ LEFT SECTION (70%):                  │
│ • Main Image Display                │
│ • Image Thumbnail Gallery           │
│ • Detailed Specifications Grid      │
│ • About This Vehicle (description)  │
│ • Auction History                   │
│                                      │
│ RIGHT SIDEBAR (30%):                │
│ • Auction Card:                     │
│   - Title & Brand                   │
│   - Current Bid (Large)             │
│   - Time Remaining                  │
│   - Total Bids                      │
│   - Condition Badge                 │
│   - Save & Share Buttons            │
│   - Message Seller Button           │
│ • Seller Info Card                  │
│ • Location Info                     │
│ • Trust Indicators                  │
└──────────────────────────────────────┘
```

### Messaging

```
┌──────────────────────────────────────┐
│  MESSAGES (/messages) - BUYER VIEW   │
├──────────────────────────────────────┤
│ LEFT PANEL (25%):                    │
│ • Search Conversations              │
│ • Conversation List:                │
│   - Seller Avatar                   │
│   - Seller Name                     │
│   - Vehicle Listed                  │
│   - Last Message Preview            │
│   - Timestamp                       │
│                                      │
│ RIGHT PANEL (75%):                  │
│ • Chat Header (Seller Info)         │
│ • Message Thread                    │
│ • Input Field                       │
│ • Send Button                       │
└──────────────────────────────────────┘
```

### Authentication

```
┌──────────────────────────────────────┐
│      LOGIN (/auth/login)             │
├──────────────────────────────────────┤
│ • Email Input                        │
│ • Password Input                     │
│ • Sign In Button                     │
│ • Help Link (Contact Support)        │
└──────────────────────────────────────┘
```

---

## 🔐 ADMIN PAGES

### Admin Layout

```
┌────────────────────────────────────────┐
│ ADMIN SIDEBAR (LEFT)                   │
├────────────────────────────────────────┤
│ • Logo/Branding                        │
│ • Dashboard (icon + text)              │
│ • Create Auction (icon + text)         │
│ • Manage Auctions (icon + text)        │
│ • Messages (icon + text)               │
│ • [Divider]                            │
│ • Logout Button                        │
└────────────────────────────────────────┘
         ↓
    (All admin pages use this layout)
```

### Admin Dashboard

```
┌────────────────────────────────────────┐
│     ADMIN DASHBOARD (/admin)           │
├────────────────────────────────────────┤
│ HEADER:                                │
│ • Title: "Admin Dashboard"             │
│ • Subtitle: "Welcome back, Admin"      │
│                                        │
│ STATS ROW (4 Cards):                  │
│ • Active Auctions (14)                │
│ • Total Views (2,847)                 │
│ • Messages (42)                       │
│ • Sold Vehicles (28)                  │
│                                        │
│ QUICK ACTIONS ROW (2 Cards):          │
│ • Create New Auction Card             │
│ • Manage Auctions Card                │
│                                        │
│ RECENT ACTIVITY SECTION:              │
│ • Activity Timeline (3-5 items)       │
│ • Timestamps                          │
└────────────────────────────────────────┘
```

### Create Auction

```
┌────────────────────────────────────────┐
│    CREATE AUCTION (/admin/create)      │
├────────────────────────────────────────┤
│ SECTION 1 - BASIC INFORMATION:        │
│ • Brand Input                          │
│ • Model Input                          │
│ • Year Input                           │
│ • Mileage Input                        │
│ • Color Input                          │
│ • Condition Dropdown                  │
│ • Transmission Input                   │
│ • Fuel Type Input                      │
│                                        │
│ SECTION 2 - PRICING & DURATION:       │
│ • Starting Bid Input                   │
│ • Reserve Price Input                  │
│ • Auction Duration Dropdown            │
│                                        │
│ SECTION 3 - DESCRIPTION:              │
│ • Large Textarea for Description       │
│                                        │
│ SECTION 4 - IMAGES:                  │
│ • Drag & Drop Area                     │
│ • File Upload Button                   │
│ • Image Preview Grid                   │
│ • Remove Image Buttons                 │
│                                        │
│ ACTIONS:                               │
│ • Publish Auction Button               │
│ • Save as Draft Button                 │
└────────────────────────────────────────┘
```

### Manage Auctions

```
┌────────────────────────────────────────┐
│   MANAGE AUCTIONS (/admin/auctions)    │
├────────────────────────────────────────┤
│ FILTER BUTTONS:                        │
│ • All • Active • Ending Soon • Ended   │
│                                        │
│ TABLE:                                 │
│ ┌────────────────────────────────────┐ │
│ │ Vehicle │ Price │ Views │ Bids │... │ │
│ ├────────────────────────────────────┤ │
│ │ Row 1   │       │       │      │...│ │
│ │ Row 2   │       │       │      │...│ │
│ │ Row 3   │       │       │      │...│ │
│ │ ...     │       │       │      │...│ │
│ │ Each row has Edit & Delete buttons  │ │
│ └────────────────────────────────────┘ │
└────────────────────────────────────────┘
```

### Admin Messages

```
┌────────────────────────────────────────┐
│    ADMIN MESSAGES (/admin/messages)    │
├────────────────────────────────────────┤
│ LEFT PANEL (25%):                      │
│ • Search Conversations                │
│ • Buyer Conversation List:            │
│   - Buyer Avatar                      │
│   - Buyer Name                        │
│   - Vehicle They're Interested In     │
│   - Last Message Preview              │
│   - Timestamp                         │
│                                        │
│ RIGHT PANEL (75%):                    │
│ • Chat Header (Buyer Info)            │
│ • Message Thread                      │
│ • Input Field                         │
│ • Send Button                         │
└────────────────────────────────────────┘
```

---

## 🔗 NAVIGATION FLOWS

### Buyer Journey
```
Home → Browse → Auction Detail → Message Seller → Messages
  ↓
About → Contact → Home
```

### Admin Workflow
```
Login → Admin Dashboard
         ├→ Create Auction → Publish
         ├→ Manage Auctions → Edit/Delete
         └→ Messages → Respond to Buyers
```

---

## 📊 PAGE BREAKDOWN

| Page | Route | Type | Components | Features |
|------|-------|------|-----------|----------|
| Home | / | Public | Hero, Featured, Search, About, CTA | Browse highlights |
| Browse | /browse | Public | Filters, Grid, Cards | Advanced search |
| Auction Detail | /auction/[id] | Public | Images, Specs, Chat | Full details |
| Messages | /messages | Public | Conversations, Chat | Buyer messaging |
| About | /about | Public | Story, Values, Stats | Company info |
| Contact | /contact | Public | Form, Contact Info | Support |
| Admin Dashboard | /admin | Protected | Stats, Actions, Activity | Overview |
| Create Auction | /admin/create | Protected | Form, Upload | Publish vehicle |
| Manage Auctions | /admin/auctions | Protected | Table, Filters | List management |
| Admin Messages | /admin/messages | Protected | Conversations, Chat | Seller responses |
| Login | /auth/login | Public | Form, Link | Authentication |

---

## 🎨 DESIGN ELEMENTS USED

- **Glass Morphism**: Modal overlays, cards
- **Gradients**: Hero section, backgrounds
- **Hover Effects**: Scale, color change, shadow
- **Icons**: Feather icons from react-icons
- **Typography**: 
  - Headers: Playfair Display (serif)
  - Body: Poppins (sans-serif)
- **Color Scheme**:
  - Dark: #1a1a1a / #0a0a0a
  - Gold: #FFD700
  - White: #f5f5f5

---

## ✅ READY TO ENHANCE

All pages have:
- ✅ Responsive design
- ✅ Proper TypeScript typing
- ✅ Consistent styling
- ✅ Mock data (ready to replace)
- ✅ Form inputs (ready to submit)
- ✅ Navigation links (ready to route)

**Next Step**: Connect to backend APIs and database! 🚀
