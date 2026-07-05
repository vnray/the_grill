# Website Build Prompt — The Grills, Food Junction (Restaurant)

Copy the block below into your AI website tool (v0, Claude Code, Dora AI, etc.). Business details neeche real research se liye gaye hain — restaurant ke actual USPs, pricing, aur services.

---

## PROMPT (copy everything below)

Build a modern, appetite-driving restaurant website for **"The Grills, Food Junction"** — a multi-cuisine grill restaurant in Gurugram, India, specializing in Indian, Chinese, Thai, and Tandoori/Grill dishes.

### Business facts to use in content

- **Rating:** 4.8★ on Google (2,292+ reviews) — this is a major trust signal, feature it prominently
- **Cuisine:** Multi-cuisine — Tandoori/Grill specialties, Chinese, Thai, North Indian
- **Price range:** ₹200–600 per person
- **Buffet options:** Veg buffet and Non-Veg buffet available (family/group friendly)
- **Special features:** All-you-can-eat option, Happy Hour food deals, reservations available
- **Also offers:** Event/party hosting and banquet-style bookings (birthdays, get-togethers, small celebrations) — this is a secondary revenue stream, give it its own section
- **Location:** Huda Complex, Sector 11, Gurugram, Haryana — opposite Siddheshwar Chowk
- **Ordering/Reservation:** Currently uses Swiggy Dineout for reservations; site should have a "Reserve a Table" CTA that can link to this or a contact form/WhatsApp
- **Vibe from reviews:** Known for generous portions, good garnishing/presentation, friendly and humble staff, clean kitchen, good value for money, popular for group dinners and small private events

### Tech stack

- **React + TypeScript (Vite)**, **Tailwind CSS**
- **Framer Motion** for scroll-in animations and hover effects
- Fully responsive, mobile-first (most diners will find this on phone while deciding where to eat tonight)

### Visual style

- Warm, appetite-driving palette: deep charcoal/black background sections mixed with warm amber/orange/red accents (grill/fire tones) — avoid cold blues/greens, they kill food appetite appeal
- Large, high-quality food photography as the visual hero of the site — food should dominate visually, not text
- Bold, confident typography for headings (something with character — not generic corporate sans-serif)
- Subtle grain/texture backgrounds to feel warm and tactile, not sterile

### Sections required

1. **Hero**
   - Full-width appetizing food photo/video background (grill/sizzling imagery)
   - Headline: something bold like "Fire-Grilled Flavors, Multi-Cuisine Magic"
   - Rating badge front and center: "4.8★ · 2,292+ Google Reviews"
   - Two CTAs: "Reserve a Table" (primary) and "View Menu" (secondary)

2. **Trust Bar**
   - 4.8★ Google rating, "X+ Years Serving Gurugram", "All You Can Eat Available", "Happy Hour Deals"

3. **Signature Dishes / Menu Highlights**
   - Card grid showcasing top categories: Tandoori Starters, Grills & Kebabs, Chinese, Thai, Curries & Mains, Breads
   - Each card: photo, name, short appetizing description, price range
   - "View Full Menu" CTA (PDF or dedicated menu page)

4. **Buffet Section** (dedicated — this is a key differentiator)
   - Two-column comparison: Veg Buffet vs Non-Veg Buffet — pricing, what's included, best for (families/groups)
   - CTA: "Book Buffet for Your Group"

5. **Ambiance / Gallery**
   - Photo grid/carousel: interior shots, food close-ups, plated dishes, group dining moments
   - Lightbox on click

6. **Events & Celebrations** (secondary business line)
   - Highlight banquet/party hosting capability — birthdays, small get-togethers, celebrations
   - "Planning an event? We've got you covered" messaging with capacity/setup mention
   - CTA: "Enquire for Event Booking"

7. **Reviews**
   - Carousel of real-style testimonial cards pulling the tone from actual reviews (great service, good value, clean kitchen, generous portions) — use placeholder names, editable later
   - "View all Google Reviews" link

8. **Location & Hours**
   - Embedded Google Map (Sector 11, Gurugram address)
   - Opening hours display (opens 12 PM, closed status indicator)
   - "Get Directions" button

9. **Reserve / Contact**
   - Simple reservation enquiry form (name, phone, date, time, party size)
   - WhatsApp button (prefilled "Hi, I'd like to reserve a table for...")
   - Call button (tel: link with the restaurant's number)

10. **Footer**
    - Logo, address, phone, social links (Instagram/Facebook), quick links to menu/events/reviews, opening hours recap

### Interaction details

- Food images should have a subtle zoom-on-hover effect (draws the eye, feels premium)
- Sticky header with "Reserve a Table" button always visible on scroll
- Scroll-triggered fade/slide-in for each section
- Mobile: sticky bottom bar with Call + WhatsApp buttons always visible (people deciding where to eat tonight need one-tap contact)

### Code quality requirements

- TypeScript interfaces for all content (menu items, buffet details, testimonials, gallery images)
- All content in a separate `data/content.ts` file — easy to update menu/prices later without touching components
- Organized structure: `/components`, `/data`, `/assets`
- Optimized images (lazy loading) since this page will be image-heavy

### Deliverable

Build section by section if needed. After the code, tell me:
1. Where to edit menu items and prices for future updates
2. How to swap in real restaurant photos
3. Deployment steps (Vercel/Netlify)

---

## Note for you

Is business ke liye website ka **primary goal** hai — reservation aur event enquiries drive karna, sirf information dena nahi. Isliye "Reserve a Table" aur "Enquire for Event" CTAs ko har section ke paas repeat karwaya hai design me — jitna easy hoga contact karna, utni zyada leads aayengi.
