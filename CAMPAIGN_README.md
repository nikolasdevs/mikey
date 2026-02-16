# Campaign Website 2026 - Akure South/North Federal Constituency

A comprehensive, modern campaign website built with Next.js 14, TypeScript, and Tailwind CSS for the House of Representatives - Akure South / Akure North Federal Constituency, Ondo State.

## 🎯 Campaign Strategy Overview

This website implements a complete digital campaign strategy focused on:

- **Brand Positioning**: Son of the soil, proven community developer, grassroots leader
- **Campaign Slogan**: "Proven Action. Real Representation."
- **Core Message**: Bridging grassroots needs with national policy through documented community impact

## 🏗️ Website Structure

### Pages Implemented

1. **Homepage** (`/`)
   - Hero section with campaign slogan and CTA buttons
   - Impact highlights showcasing 6 key achievement areas
   - Video message section (placeholder for candidate message)
   - Upcoming events calendar
   - Call to action section

2. **About** (`/about`)
   - Candidate story and background
   - Education and professional history
   - Community involvement
   - Why running for office
   - Leadership values (Accountability, Transparency, Youth Inclusion, etc.)

3. **Achievements** (`/achievements`)
   - Categorized achievements:
     - Youth & Employment
     - Education
     - Community Development
     - Economic Empowerment
     - Social Impact
   - Each achievement includes dates, descriptions, and measurable impact
   - Statistics section with key numbers

4. **Activities** (`/activities`)
   - Chronological blog of community engagements
   - Upcoming events section
   - Town halls, market visits, stakeholder consultations
   - Each activity includes date, location, attendees, and description

5. **Policy Agenda** (`/agenda`)
   - 6 Policy Pillars:
     - Youth Employment & Skill Development
     - SME & Local Business Support
     - Infrastructure & Urban Development
     - Education & Scholarships
     - Healthcare Access
     - Women & Family Empowerment
   - Implementation timeline (0-6 months, 6-24 months, 2-4 years)
   - Accountability promise

6. **Media & Press** (`/media`)
   - Campaign videos
   - Press features and articles
   - Media interviews
   - Photo gallery
   - Campaign materials (flyers, policy briefs)

7. **Get Involved** (`/get-involved`)
   - Volunteer opportunities
   - Volunteer application form
   - Campaign support/donation information
   - Newsletter signup
   - WhatsApp community link

8. **Contact** (`/contact`)
   - Campaign office information
   - Contact form
   - Social media links
   - Community issue reporting
   - Location map placeholder

## 🎨 Design System

### Colors (Campaign Brand)

- **Deep Blue** (`#1e3a8a`): Trust & leadership
- **Emerald Green** (`#059669`): Growth & development
- **White**: Integrity
- **Gold** (`#f59e0b`): Accent color

### Typography

- Primary Font: Geist Sans (modern, clean, readable)
- Font sizes optimized for mobile-first design
- Strong hierarchy with bold headings

### Mobile-First Design

- Fully responsive navigation with mobile menu
- Touch-friendly buttons and forms
- Optimized images and layouts for all screen sizes
- Section padding scales with viewport size

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to view the website.

## 📝 Customization Guide

### 1. Update Candidate Information

**File: `app/layout.tsx`**

- Update metadata title and description
- Add candidate name and constituency details

**Files to update with candidate info:**

- `app/about/page.tsx` - Add education, professional history, background
- `app/page.tsx` - Update campaign slogan if choosing different option

### 2. Add Photos

Replace placeholder images in:

- Homepage hero section (`app/page.tsx`)
- About page (`app/about/page.tsx`)
- Achievements (`app/achievements/page.tsx`)
- Activities (`app/activities/page.tsx`)
- Media gallery (`app/media/page.tsx`)

Use Next.js Image component for optimization:

```tsx
import Image from "next/image";

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={800}
  height={600}
  className="rounded-lg"
/>;
```

### 3. Update Contact Information

**File: `app/contact/page.tsx` and `app/components/Footer.tsx`**

- Campaign office address
- Phone numbers
- Email addresses
- Social media links
- WhatsApp number

### 4. Add Real Social Media Links

**File: `app/components/Footer.tsx`**
Update href attributes for:

- Facebook
- Twitter/X
- Instagram
- WhatsApp

### 5. Customize Achievements

**File: `app/achievements/page.tsx`**

- Update dates, numbers, and descriptions
- Add more achievements as needed
- Replace placeholder images with actual photos

### 6. Update Events Calendar

**File: `app/activities/page.tsx`**

- Add real upcoming events
- Document past engagements with photos
- Update dates and locations

### 7. Configure Campaign Theme

**File: `app/globals.css`**
Customize campaign colors:

```css
:root {
  --campaign-blue: #1e3a8a; /* Your primary color */
  --campaign-green: #059669; /* Your secondary color */
  --campaign-gold: #f59e0b; /* Accent color */
}
```

### 8. Add Video Content

**File: `app/page.tsx` (Homepage) and `app/media/page.tsx`**

Replace video placeholders with embedded videos:

```tsx
<iframe
  width="100%"
  height="100%"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Campaign Video"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>
```

### 9. Set Up Form Handling

Forms are currently client-side only. To make them functional:

**Option A: Use a form service**

- Formspree: https://formspree.io
- Web3Forms: https://web3forms.com
- EmailJS: https://www.emailjs.com

**Option B: Build backend API**
Create API routes in `app/api/` directory:

- `/api/volunteer` - Handle volunteer applications
- `/api/contact` - Handle contact form submissions
- `/api/newsletter` - Handle newsletter signups

Example API route:

```typescript
// app/api/contact/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();

  // Process form data (send email, save to database, etc.)

  return NextResponse.json({ success: true });
}
```

## 🔧 Advanced Features to Add

### 1. Database Integration (Optional)

For dynamic content management, integrate Prisma + PostgreSQL:

```bash
npm install prisma @prisma/client

npx prisma init
```

Create schemas for:

- Achievements
- Activities/Events
- Blog posts
- Newsletter subscribers
- Volunteer applications

### 2. CMS Integration (Recommended)

For non-technical team members to update content:

**Option A: Sanity CMS**

```bash
npm install @sanity/client next-sanity
```

**Option B: Strapi**

```bash
npx create-strapi-app my-cms
```

### 3. Analytics

Add Google Analytics or Plausible Analytics:

**File: `app/layout.tsx`**

```tsx
import Script from "next/script";

// Add in layout
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>;
```

### 4. SEO Enhancements

Already implemented:

- Metadata in each page
- Semantic HTML
- Mobile optimization

To enhance further:

- Add Open Graph images
- Create sitemap.xml
- Add structured data (JSON-LD)
- Set up robots.txt

### 5. Performance Optimization

Current optimizations:

- Server-side rendering
- Automatic code splitting
- Image optimization with Next.js Image

Additional optimizations:

- Add loading skeletons
- Implement lazy loading
- Use CDN for media (Cloudinary recommended)
- Enable ISR (Incremental Static Regeneration) for dynamic pages

## 🚢 Deployment

### Recommended: Vercel (Free Tier Available)

1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables
4. Deploy

```bash
npm install -g vercel
vercel
```

### Alternative: Netlify, Railway, or DigitalOcean

All support Next.js 14 with minimal configuration.

## 📱 Mobile Optimization

✅ Implemented:

- Responsive navigation with hamburger menu
- Touch-friendly buttons and links
- Mobile-first CSS with responsive breakpoints
- Optimized images for mobile devices
- Fast loading times

## ♿ Accessibility Features

✅ Implemented:

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast ratios meet WCAG standards
- Focus states on interactive elements

## 📈 Key Performance Indicators (KPIs)

Track these metrics:

- Page views per section
- Newsletter signup conversion rate
- Volunteer application submissions
- Contact form submissions
- Social media clicks
- Average time on site
- Mobile vs desktop traffic

## 🔒 Security Considerations

- Use HTTPS (automatically provided by Vercel/Netlify)
- Validate all form inputs
- Implement rate limiting for forms
- Use environment variables for sensitive data
- Keep dependencies updated

## 📞 Support & Maintenance

### Regular Updates Needed:

- Weekly: Update activities/events
- Monthly: Add new achievements
- Ongoing: Respond to contact form submissions
- Regular: Update social media feeds

### Content Best Practices:

- Use authentic photos from actual community events
- Keep language clear and accessible
- Update events calendar regularly
- Share regular progress reports
- Maintain consistent posting schedule

## 📄 License

This is a campaign website template. Customize and use as needed for your political campaign.

## 🤝 Contributing

To contribute improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Campaign Slogan Options** (from strategy document):

- Option A: "Stronger Akure. Greater Representation."
- Option B: "Our Voice. Our Future."
- Option C: "Proven Action. Real Representation." ⭐ **Currently Used**
- Option D: "Building Today. Securing Tomorrow."

---

Built with ❤️ for Akure South & North Federal Constituency

Website demonstrates the three key voter questions:

1. ✅ Who is this person really? → **About page**
2. ✅ Has he actually done anything? → **Achievements page**
3. ✅ Can I trust him to represent me? → **Track record + Activities**
