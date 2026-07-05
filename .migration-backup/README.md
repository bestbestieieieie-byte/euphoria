# 🚀 Rostock Discord Community - Next.js

A sleek, minimal, modern Discord community website built with Next.js 14, TypeScript, and design tokens.

---

## ✨ Features

- **Modern Stack**: Next.js 14 App Router + TypeScript
- **Design System**: CSS Modules + Design Tokens
- **Responsive**: Mobile-first, desktop-optimized
- **Accessible**: Semantic HTML, focus states, ARIA labels
- **Performance**: Optimized images, code splitting
- **Branding**: Your Outfit font + Blue/Pink gradient theme

---

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` in your browser.

---

## 📁 Project Structure

```
rostock-nextjs/
├── app/
│   ├── layout.tsx          # Root layout (metadata, fonts)
│   └── page.tsx            # Home page (wires all sections)
├── components/
│   ├── Header.tsx          # Navigation + mobile menu
│   ├── Hero.tsx            # Hero section with CTA
│   ├── Stats.tsx           # Stats grid
│   ├── Features.tsx        # Features grid
│   ├── Team.tsx            # Team members
│   ├── CTA.tsx             # Call-to-action
│   ├── Footer.tsx          # Footer
│   ├── Button.tsx          # Reusable button
│   ├── Card.tsx            # Reusable card
│   └── *.module.css        # Component styles
├── lib/
│   └── data.ts             # All content data
├── styles/
│   ├── tokens.css          # Design tokens (colors, spacing, etc.)
│   └── globals.css         # Global styles + animations
├── public/
│   └── assets/             # Images (logo, owners)
└── package.json
```

---

## 🎨 Design Tokens

All design decisions are centralized in `styles/tokens.css`:

### Colors
```css
--color-primary-start: #3b82f6;   /* Blue */
--color-primary-end: #ec4899;     /* Pink */
--color-background: #0a0a0f;
--color-surface: #111118;
--color-text-primary: #ffffff;
--color-text-secondary: #a1a1aa;
```

### Spacing Scale
```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-4: 1rem;     /* 16px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-24: 6rem;    /* 96px */
```

### Typography
```css
--font-size-xs: 0.75rem;    /* 12px */
--font-size-base: 1rem;     /* 16px */
--font-size-xl: 1.25rem;    /* 20px */
--font-size-3xl: 1.875rem;  /* 30px */
--font-size-5xl: 3rem;      /* 48px */
```

### Border Radius
```css
--radius-sm: 0.375rem;   /* 6px */
--radius-md: 0.5rem;     /* 8px */
--radius-lg: 0.75rem;    /* 12px */
--radius-xl: 1rem;       /* 16px */
--radius-2xl: 1.5rem;    /* 24px */
```

---

## 🛠️ How to Customize

### 1. Update Content

Edit `lib/data.ts`:

```typescript
// Change stats
export const statsData: StatItem[] = [
  {
    icon: Users,
    value: '2,000+',  // ← Update this
    label: 'Active Members',
  },
  // ... add more stats
];

// Change features
export const featuresData: FeatureItem[] = [
  {
    icon: Zap,
    title: 'Your Feature',
    description: 'Your description',
  },
  // ... add more features
];

// Update team members
export const ownersData: OwnerData[] = [
  {
    displayName: 'New Member',
    username: 'newmember',
    userId: '123456789',
    image: '/assets/member.png',  // Add image to public/assets/
  },
];
```

### 2. Change Colors

Edit `styles/tokens.css`:

```css
:root {
  /* Change primary gradient */
  --color-primary-start: #yourcolor;
  --color-primary-end: #yourcolor;
  
  /* Change background */
  --color-background: #yourcolor;
  --color-surface: #yourcolor;
}
```

### 3. Change Font

**Option A: Use another Google Font**

Edit `styles/globals.css`:

```css
/* Line 1: Change the font import */
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700;800;900&display=swap');

/* Line 23: Update the font-family */
body {
  font-family: 'YourFont', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

**Option B: Use local fonts**

1. Add font files to `public/fonts/`
2. Update `styles/globals.css`:

```css
@font-face {
  font-family: 'YourFont';
  src: url('/fonts/YourFont-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

body {
  font-family: 'YourFont', sans-serif;
}
```

### 4. Adjust Spacing

Edit `styles/tokens.css` and change spacing values:

```css
:root {
  --space-4: 1.5rem;  /* Increase from 1rem to 1.5rem */
}
```

Then all components using `var(--space-4)` will update automatically.

### 5. Change Border Radius

Make corners sharper or rounder in `styles/tokens.css`:

```css
:root {
  /* Sharp corners */
  --radius-lg: 0.25rem;
  
  /* Very rounded corners */
  --radius-lg: 1.5rem;
  
  /* Pill shape */
  --radius-lg: 9999px;
}
```

---

## 📝 How to Add New Components

### Step 1: Create Component File

Create `components/YourComponent.tsx`:

```typescript
import React from 'react';
import styles from './YourComponent.module.css';

interface YourComponentProps {
  title: string;
  description: string;
}

export const YourComponent: React.FC<YourComponentProps> = ({
  title,
  description,
}) => {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
      </div>
    </section>
  );
};
```

### Step 2: Create Component Styles

Create `components/YourComponent.module.css`:

```css
.section {
  padding: var(--space-24) 0;
}

.title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-4);
}

.description {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}
```

### Step 3: Add to Page

Edit `app/page.tsx`:

```typescript
import { YourComponent } from '@/components/YourComponent';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <YourComponent 
        title="Your Title" 
        description="Your description" 
      />
      {/* ... rest of sections */}
    </main>
  );
}
```

---

## 🎯 How to Add a New Page

### Step 1: Create Page File

Create `app/about/page.tsx`:

```typescript
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  return (
    <main>
      <Header />
      <section style={{ padding: '120px 0 60px' }}>
        <div className="container">
          <h1>About Rostock</h1>
          <p>Your about content here...</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
```

### Step 2: Add Navigation Link

Edit `components/Header.tsx`:

```typescript
const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Stats', href: '#stats' },
  { label: 'Team', href: '#team' },
  { label: 'About', href: '/about' },  // ← Add this
];
```

Access at `http://localhost:3000/about`

---

## ♿ Accessibility Features

- Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`)
- Focus states on all interactive elements
- Keyboard navigation support
- ARIA labels where needed
- Color contrast meets WCAG AA standards
- Alt text on all images

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build the app
npm run build

# Deploy the 'out' folder to Netlify
```

### Deploy to Any Static Host

```bash
# Build static export
npm run build

# Upload the '.next' folder
```

---

## 🎓 Component Pattern Examples

### Using Design Tokens in Components

```css
/* Good: Use tokens */
.button {
  padding: var(--space-4) var(--space-8);
  font-size: var(--font-size-base);
  border-radius: var(--radius-lg);
  color: var(--color-text-primary);
}

/* Bad: Hardcoded values */
.button {
  padding: 16px 32px;
  font-size: 16px;
  border-radius: 12px;
  color: #ffffff;
}
```

### Creating Reusable Components

```typescript
// components/Section.tsx
interface SectionProps {
  children: React.ReactNode;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, id }) => {
  return (
    <section id={id} style={{ padding: 'var(--space-24) 0' }}>
      <div className="container">
        {children}
      </div>
    </section>
  );
};

// Usage:
<Section id="about">
  <h2>About Us</h2>
  <p>Content here...</p>
</Section>
```

### Adding Animations

Use existing animation classes from `styles/globals.css`:

```typescript
<div className="animate-fadeIn">
  This fades in on mount
</div>

<div className="animate-slideInLeft">
  This slides in from the left
</div>

<div className="animate-float">
  This floats continuously
</div>
```

Or create custom animations in your component's CSS module:

```css
@keyframes yourAnimation {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.yourElement {
  animation: yourAnimation 0.6s ease-out;
}
```

---

## 🔧 Troubleshooting

### Images not loading
- Check files are in `public/assets/`
- Verify paths in `lib/data.ts` start with `/assets/`
- Clear Next.js cache: `rm -rf .next`

### Styles not applying
- Ensure CSS Modules use `.module.css` extension
- Check class names match between .tsx and .module.css
- Verify tokens.css is imported in globals.css

### Build errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### TypeScript errors
- Check all imports use `@/` alias correctly
- Verify interfaces match component props
- Run `npm run lint` to check for issues

---

## 📚 Resources

- **Next.js**: https://nextjs.org/docs
- **TypeScript**: https://www.typescriptlang.org/docs
- **CSS Modules**: https://github.com/css-modules/css-modules
- **Lucide Icons**: https://lucide.dev

---

## ✅ Migration Checklist

- [ ] `npm install` completed
- [ ] Dev server runs (`npm run dev`)
- [ ] All images display correctly
- [ ] Content updated in `lib/data.ts`
- [ ] Colors customized in `styles/tokens.css`
- [ ] Discord link updated
- [ ] Build succeeds (`npm run build`)
- [ ] Deployed to hosting

---

**Built with ❤️ using Next.js 14, TypeScript, and design tokens.**

**Questions? Check the examples above or refer to the Next.js documentation!**
