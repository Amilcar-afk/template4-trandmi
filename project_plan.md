# Trandmi — European Brand Showcase

## 1. Project Description
A premium B2B institutional showcase website for Trandmi, a Korean skincare brand distributed exclusively in Europe (France, Germany, Italy, Belgium) through professional partners. The site is a brand showcase and lead-generation platform targeting clinics, institutes, and professional cosmetic distributors. No e-commerce — no cart, no checkout, no public pricing. Every page drives qualified visitors toward submitting a B2B quote request.

## 2. Page Structure
- `/` — Home (hero, featured products, testimonials, CTA)
- `/laboratory` — Le Laboratoire (R&D, certifications, lab heritage)
- `/products` — Products / Range (catalog grid, Skincare Pro line)
- `/distribution` — Distribution & Exclusivity (territories map, positioning)
- `/professional` — Professional Space (downloads, B2B FAQ)
- `/request-quote` — Request a Quote (primary conversion form)
- `/contact` — Contact (general inquiries)
- `/not-found` — 404 page

## 3. Core Features
- [ ] 4-language switcher: FR / EN / IT / DE
- [ ] Sticky header with "Request a Quote" CTA button
- [ ] Video hero background (lab/product macro footage)
- [ ] Product catalog grid (11 products, no pricing, no cart)
- [ ] Skincare Pro professional-only product line
- [ ] Laboratory credibility section (R&D, certifications, GMP)
- [ ] Distribution territories map (visual + list)
- [ ] Professional space with downloadable PDF catalog
- [ ] B2B FAQ accordion
- [ ] Quote request form (company, country, role, volume, products, message)
- [ ] General contact form
- [ ] Partner testimonials with ratings
- [ ] Smooth scroll, parallax, micro-interactions
- [ ] SEO-friendly structure across all 4 languages

## 4. Data Model Design
No database needed — static brand showcase. Forms connect through Readdy form backend.

## 5. Backend / Third-party Integration Plan
- Supabase: Not required
- Shopify: Not applicable (no e-commerce)
- Stripe: Not applicable (no payments)
- Readdy Forms: Quote request form + Contact form + Newsletter

## 6. Development Phase Plan

### Phase 1: Foundation + Home Page + Core Components
- Goal: Rebuild project foundation with clinical color palette, i18n structure, global Navbar/Footer, and full Home page
- Deliverable: New tailwind config, fonts, i18n setup, Navbar, Footer, Home page (Hero, Featured Products, Testimonials, CTA)

### Phase 2: Product & Laboratory Pages
- Goal: Build the product catalog and laboratory credibility pages
- Deliverable: Products/Range page with grid + Skincare Pro, Laboratory page with R&D content

### Phase 3: Distribution, Professional Space, Conversion Pages
- Goal: Build remaining pages and functional forms
- Deliverable: Distribution page, Professional Space, Quote Request form, Contact form

### Phase 4: Polish & SEO
- Goal: Language switcher behavior, SEO metadata across languages, micro-interactions, build check
- Deliverable: Fully polished, production-ready B2B showcase