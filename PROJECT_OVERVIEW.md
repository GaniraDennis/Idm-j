# Intentional Discipleship Movement (IDM) Website

## Overview
A high-end, modern, Christ-centered ministry website built with React and Tailwind CSS featuring extensive animations and a clean, professional design.

## Features

### Design & Style
- ✅ Clean, bold, faith-driven aesthetic
- ✅ Modern typography with Playfair Display for headings and Inter for body text
- ✅ Warm color palette: Purple (#6b46c1), Green (#7cb342), Dark Navy, with white space
- ✅ Fully responsive (desktop, tablet, mobile)
- ✅ Mobile-first approach with hamburger menu

### Animations
- ✅ Smooth page transitions
- ✅ Scroll-triggered animations using Intersection Observer
- ✅ Hero section text reveal animations
- ✅ Hover effects on buttons (scale, glow, ripple)
- ✅ Card hover effects (lift, shadow, border glow)
- ✅ Sticky header with shrink-on-scroll
- ✅ Animated CTA buttons with hover states
- ✅ Back to top button with smooth scroll
- ✅ Form field floating labels
- ✅ Success message animations

### Pages

#### 1. Home Page (`/src/app/pages/HomePage.tsx`)
- Hero section with animated text and CTAs
- "Why IDM Exists" section with icon cards
- 7-Month Programme highlight with 3 phase cards
- "What We Do" grid with ministry areas
- "Why Join IDM" value proposition
- Founder section
- Final CTA section

#### 2. About Us (`/src/app/pages/AboutPage.tsx`)
- Vision and Mission sections
- Core beliefs with expandable cards
- Scripture-based messaging
- Approach to discipleship

#### 3. Programs (`/src/app/pages/ProgramsPage.tsx`)
- Detailed 7-Month Programme with accordion sections
- Programme stats and phases
- Additional programmes grid
- Custom training options

#### 4. Get Involved (`/src/app/pages/GetInvolvedPage.tsx`)
- Four main involvement pathways
- Partnership levels with pricing tiers
- Student testimonials
- FAQ section

#### 5. Contact (`/src/app/pages/ContactPage.tsx`)
- Animated contact form with floating labels
- Contact information cards
- Office hours
- Quick links to other sections
- Prayer request CTA

### Components

#### Navigation
- **Header** (`/src/app/components/Header.tsx`)
  - Sticky navigation with shrink effect
  - Logo integration
  - Desktop and mobile menus
  - Active page indication
  - Primary and secondary CTAs

- **Footer** (`/src/app/components/Footer.tsx`)
  - Mission statement
  - Quick links
  - Contact information
  - Social media icons
  - Scripture anchor (Matthew 28:19)

#### Utilities
- **BackToTop** (`/src/app/components/BackToTop.tsx`)
  - Appears after scrolling 300px
  - Smooth scroll to top
  - Animated appearance

- **LoadingSpinner** (`/src/app/components/LoadingSpinner.tsx`)
  - Dual-ring spinner with brand colors

### Styling

#### CSS Files
- **animations.css** - All custom animations
  - Scroll animations
  - Fade effects
  - Slide animations
  - Button effects
  - Hover states

- **fonts.css** - Typography
  - Google Fonts: Playfair Display & Inter
  - Font family assignments

- **theme.css** - Tailwind theme customization
  - CSS variables for colors
  - Dark mode support
  - Component styling

### Brand Colors
- Primary Purple: `#6b46c1`
- Secondary Green: `#7cb342`
- Dark Navy: `#1e293b`
- Light variants for gradients

### Typography
- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)
- Strong hierarchy throughout

## Technical Stack
- **Framework**: React 18
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Language**: TypeScript

## Key Interactions

### Navigation
- Single-page application with client-side routing
- Smooth page transitions
- Scroll to top on page change

### Scroll Effects
- Intersection Observer for element animations
- Sticky header that shrinks on scroll
- Back to top button visibility toggle

### Form Interactions
- Floating label inputs
- Form validation
- Success state with animation
- Mock form submission

## File Structure
```
/src
  /app
    /components
      - Header.tsx
      - Footer.tsx
      - BackToTop.tsx
      - LoadingSpinner.tsx
    /pages
      - HomePage.tsx
      - AboutPage.tsx
      - ProgramsPage.tsx
      - GetInvolvedPage.tsx
      - ContactPage.tsx
    /utils
      - scroll.ts
    - App.tsx
  /styles
    - index.css
    - animations.css
    - fonts.css
    - theme.css
    - tailwind.css
```

## Logo Integration
- Logo imported via Figma asset scheme
- Displayed prominently in header
- Responsive sizing based on scroll state
- Links back to home page

## Accessibility
- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Screen reader friendly
- Proper heading hierarchy

## Performance Optimizations
- Lazy scroll animations (Intersection Observer)
- CSS-based animations (hardware accelerated)
- Optimized image loading
- Minimal JavaScript overhead

## Biblical Foundation
The site maintains a Kingdom-focused voice throughout:
- No hype language
- Clear calls to obedience and growth
- Scripture anchors in key sections
- Formation-focused messaging

## Brand Voice
- Bold
- Biblical
- Formational
- Purposeful
- Professional yet passionate
