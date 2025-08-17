# BetaFix - Artisan Services Platform

A modern, responsive website for BetaFix, an on-demand artisan services platform.

## 🚀 Features

### Responsive Design
- **Mobile-first approach** with progressive enhancement
- **Cross-browser compatibility** with consistent font rendering
- **Breakpoints**: xs (475px), sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Touch-friendly interactions** for mobile devices

### Waitlist System
- **Modal-based form** that appears over the current page
- **No page redirects** - seamless user experience
- **Form validation** with real-time feedback
- **Data storage** in localStorage (can be easily replaced with API calls)
- **Admin dashboard** to view and export submissions

### Components
- **Hero Section** with service request form
- **Roadmap Section** with responsive timeline
- **CTA Section** with benefits and quick start guide
- **Navigation** with language toggle
- **Waitlist Modal** with customer/artisan registration

## 📱 Waitlist System

### How it Works
1. **Modal Trigger**: Any "Join Waitlist" button opens the modal
2. **Form Fields**:
   - Full Name (required)
   - Email Address (required)
   - Phone Number (required)
   - User Type: Customer or Artisan (radio buttons)
   - Artisan Type: Dropdown (only shown if "Artisan" is selected)
3. **Data Storage**: Currently uses localStorage, easily replaceable with API
4. **Success State**: Shows confirmation message before auto-closing

### Data Structure
```typescript
interface WaitlistEntry {
  id: string
  fullName: string
  email: string
  phoneNumber: string
  userType: 'customer' | 'artisan'
  artisanType?: string
  timestamp: string
}
```

### Admin Access
- **URL**: `/admin/waitlist`
- **Features**:
  - View all submissions
  - Filter by customer/artisan type
  - Export data as CSV
  - Real-time statistics
  - Responsive table design

## 🛠️ Technical Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom configuration
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context for waitlist modal
- **TypeScript**: Full type safety

## 📁 File Structure

```
├── app/
│   ├── admin/waitlist/page.tsx    # Admin dashboard
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with providers
│   └── page.tsx                  # Home page
├── components/
│   ├── CTASection.tsx            # Call-to-action section
│   ├── HeroSection.tsx           # Hero with form
│   ├── Navbar.tsx                # Navigation
│   ├── RoadmapSection.tsx        # Roadmap timeline
│   └── WaitlistModal.tsx         # Waitlist form modal
├── contexts/
│   └── WaitlistContext.tsx       # Global waitlist state
└── tailwind.config.js            # Tailwind configuration
```

## 🎨 Design System

### Colors
- **Primary**: Black (#000000), White (#FFFFFF)
- **Grey Scale**: 50-900 with consistent spacing
- **Semantic**: Green for success, Orange for artisans

### Typography
- **Font**: Inter with system fallbacks
- **Responsive scaling**: 3xl → 6xl for headings
- **Font smoothing**: Optimized for all browsers

### Components
- **Buttons**: Primary (black), Secondary (white border)
- **Inputs**: Consistent focus states with ring
- **Cards**: White background with subtle shadows

## 🔧 Setup & Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## 📊 Data Management

### Current Storage
- **Location**: Browser localStorage
- **Key**: `betafix_waitlist`
- **Format**: JSON array of WaitlistEntry objects

### Future Integration
To replace localStorage with a real API:

1. **Update WaitlistModal.tsx**:
   ```typescript
   // Replace localStorage logic with API call
   const response = await fetch('/api/waitlist', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(waitlistData)
   })
   ```

2. **Update Admin Page**:
   ```typescript
   // Replace localStorage with API call
   const response = await fetch('/api/waitlist')
   const data = await response.json()
   ```

## 🎯 Key Features

### Responsive Breakpoints
- **Mobile**: < 640px - Stacked layouts, smaller text
- **Tablet**: 768px - 1024px - Intermediate layouts
- **Desktop**: > 1024px - Full layouts with hover effects
- **Large**: > 1280px - Enhanced visual effects

### Font Consistency
- **Webkit**: `-webkit-font-smoothing: antialiased`
- **Firefox**: `-moz-osx-font-smoothing: grayscale`
- **Text Rendering**: `text-rendering: optimizeLegibility`
- **Font Features**: Kerning and ligatures enabled

### Modal System
- **Backdrop blur** for focus
- **Click outside to close**
- **Escape key support**
- **Smooth animations**
- **Form validation**
- **Success feedback**

## 🚀 Deployment

The site is ready for deployment on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any static hosting service

## 📈 Analytics & Monitoring

Consider adding:
- **Google Analytics** for user behavior
- **Form analytics** for conversion tracking
- **Error monitoring** (Sentry)
- **Performance monitoring** (Web Vitals)

## 🔒 Security Considerations

For production:
- **Input validation** on server-side
- **Rate limiting** for form submissions
- **CSRF protection**
- **Data encryption** for sensitive information
- **GDPR compliance** for data handling

---

Built with ❤️ for BetaFix - Revolutionizing artisan services in Nigeria.
