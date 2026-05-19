# Portfolio Application Specification

## 1. Project Overview

- **Project Name**: Minimal Portfolio
- **Type**: Full-stack Next.js portfolio webapp
- **Core Functionality**: A professional portfolio showcasing projects, skills, blog posts, and contact information with a refined minimal aesthetic
- **Target Users**: Potential employers, clients, and collaborators

## 2. Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom configuration
- **Database**: MongoDB (via MongoDB Atlas) for blog posts and contact messages
- **Deployment**: Vercel
- **Animations**: Framer Motion

## 3. UI/UX Specification

### Layout Structure

**Global Layout**
- Fixed navigation header (transparent, becomes solid on scroll)
- Main content area with max-width 1200px
- Footer with social links and copyright

**Pages**
1. **Home** - Hero section, featured projects preview, skills highlight, call-to-action
2. **About** - Personal story, experience timeline, education
3. **Projects** - Grid of project cards with filtering
4. **Blog** - List of blog posts with categories
5. **Contact** - Contact form, social links, location info

**Responsive Breakpoints**
- Mobile: < 640px (single column)
- Tablet: 640px - 1024px (two columns)
- Desktop: > 1024px (full layout)

### Visual Design

**Color Palette**
- Background: `#FAFAF9` (warm off-white)
- Surface: `#FFFFFF` (pure white for cards)
- Text Primary: `#1A1A1A` (near black)
- Text Secondary: `#6B6B6B` (warm gray)
- Accent: `#C9A962` (muted gold)
- Accent Hover: `#B8954F` (darker gold)
- Border: `#E5E5E5` (light gray)

**Typography**
- Headings: `Playfair Display` (serif, elegant)
- Body: `DM Sans` (clean, modern sans-serif)
- Code: `JetBrains Mono` (monospace for tech details)
- H1: 64px / 72px line-height
- H2: 48px / 56px line-height
- H3: 32px / 40px line-height
- Body: 18px / 28px line-height
- Small: 14px / 20px line-height

**Spacing System**
- Section padding: 120px vertical, 24px horizontal
- Component gap: 32px
- Card padding: 32px
- Element spacing: 16px

**Visual Effects**
- Card shadows: `0 4px 24px rgba(0,0,0,0.06)`
- Hover shadows: `0 8px 32px rgba(0,0,0,0.1)`
- Border radius: 12px for cards, 8px for buttons
- Transitions: 300ms ease-out

### Components

**Navigation**
- Logo (text-based): First name in Playfair Display
- Links: Home, About, Projects, Blog, Contact
- Mobile: Hamburger menu with slide-in drawer
- State: Transparent → solid white on scroll

**Hero Section**
- Large heading with name
- Subtitle with role/title
- Brief tagline
- CTA buttons: "View Work" and "Contact Me"
- Subtle scroll indicator

**Project Cards**
- Thumbnail image (16:9 ratio)
- Project title
- Tech stack tags
- Brief description
- Links: Live demo, GitHub
- Hover: Slight lift with shadow increase

**Skill Cards**
- Icon or logo
- Skill name
- Proficiency level (visual bar)
- Category grouping

**Blog Cards**
- Featured image
- Category tag
- Title
- Excerpt (2 lines)
- Date and read time
- Hover: Image zoom effect

**Contact Form**
- Name field
- Email field
- Subject field
- Message textarea
- Submit button
- Success/error states

**Buttons**
- Primary: Gold background, dark text
- Secondary: White background, dark border
- States: Default, hover, active, disabled

## 4. Functionality Specification

### Core Features

1. **Responsive Navigation**
   - Smooth scroll to sections
   - Active state for current page
   - Mobile drawer with animated open/close

2. **Project Portfolio**
   - Filter by technology (All, Frontend, Backend, Full-stack)
   - Project detail modal or separate page
   - External links to live demos and repos

3. **Blog System**
   - Markdown-based blog posts
   - Category filtering
   - Reading time calculation
   - Related posts suggestions

4. **Contact Form**
   - Form validation (client-side)
   - Backend API endpoint for submission
   - MongoDB storage for messages
   - Email notification (optional)

5. **Animations**
   - Page load: Staggered fade-in for elements
   - Scroll: Elements fade in as they enter viewport
   - Hover: Smooth transitions on all interactive elements

### Data Models

**Project**
```
{
  title: string
  description: string
  techStack: string[]
  image: string
  liveUrl: string
  githubUrl: string
  featured: boolean
  category: 'frontend' | 'backend' | 'fullstack'
}
```

**BlogPost**
```
{
  title: string
  slug: string
  excerpt: string
  content: string (markdown)
  coverImage: string
  category: string
  publishedAt: Date
  readTime: number
}
```

**ContactMessage**
```
{
  name: string
  email: string
  subject: string
  message: string
  createdAt: Date
}
```

## 5. Acceptance Criteria

### Visual Checkpoints
- [ ] Navigation is visible and functional on all screen sizes
- [ ] Hero section displays with proper typography and spacing
- [ ] Project cards render with images and hover effects
- [ ] Blog posts display with proper formatting
- [ ] Contact form has all fields and validation
- [ ] Animations are smooth and not jarring
- [ ] Color scheme matches specification exactly
- [ ] Typography uses specified font families

### Functionality Checkpoints
- [ ] All navigation links work correctly
- [ ] Project filtering functions properly
- [ ] Contact form validates and submits
- [ ] Mobile menu opens and closes smoothly
- [ ] Page transitions are smooth
- [ ] No console errors on any page
- [ ] Vercel deployment succeeds

### Performance Checkpoints
- [ ] Images are optimized
- [ ] No layout shifts on load
- [ ] First contentful paint < 1.5s
- [ ] No blocking resources