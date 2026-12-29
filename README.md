# Cluj ShareHome

Practical shared housing matching platform for students and young professionals in Cluj-Napoca (and expandable to other Romanian university cities).

## The Real Problem
- ~70,000 students in Cluj-Napoca
- Only ~15,000 dorm beds available
- Result: massive private rental demand, high prices, poor quality, and matching friction
- Young professionals also struggle with affordable options

Demand heavily exceeds supply of suitable, verified shared housing.

## Solution
Simple marketplace:
- Landlords / existing tenants list available rooms or spots in shared apartments
- Seekers browse, filter by price/location/university, and request to join
- Basic verification + messaging
- Low-friction, mobile-first

## Profit Model (Practical)
- Commission on successful long-term matches (e.g. 5-8% of first month rent or flat fee)
- Premium listings for landlords
- Featured placement / ads for local services (furniture, utilities)
- Later: insurance partnerships or cleaning services upsell

## How to Start (Action Plan)
1. **Week 1-2: Validate**
   - Talk to 20+ students and 10 landlords in Cluj (Facebook groups, university groups, OLX).
   - Confirm biggest pain: finding trustworthy roommates or affordable spots.

2. **Week 3-4: MVP**
   - Deploy this landing + listing form.
   - Manual matching via WhatsApp/email first.
   - Post in student groups.

3. **Month 2: Grow supply**
   - Partner with 5-10 landlords who already rent rooms.
   - Offer free first listing.

4. **Month 3+: Monetize & expand**
   - Introduce commission.
   - Expand to Bucharest or Timisoara if traction in Cluj.

## Tech (Keep It Simple)
- Next.js App Router + Tailwind
- Deploy free on Vercel
- Start with static/mock data, add database later (Supabase or Prisma)
- No over-engineering. Ship fast.

## Quick Start
```bash
npm install
npm run dev
```

Then deploy to Vercel.

---
Built to solve a real Romanian problem. Not a toy.