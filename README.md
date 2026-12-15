# Hotel Golden Pagoda — React

React (Vite + React Router) port of the original static site. The stylesheet is the original `style.css`, unchanged.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs dist/
```

## Where things are
- `src/data/data.js` — all content & config (phone, email, booking URL, rooms, places, FAQ, …). Edit this file to update the site.
- `src/pages/` — Home, About, Rooms, RoomDetail, Explore, District, Contact, LiveConditions
- `src/components/` — Layout (header / drawer / footer / floating buttons), Booking, Carousel, Hero, Testimonials, Faq, Cards, Icon, …
- `src/styles/style.css` — original design system, untouched

## URLs
Pages now use clean URLs (`/rooms/deluxe` instead of `/rooms/deluxe.html`). Because this is a single-page app, the host must serve
`index.html` for unknown paths — `public/_redirects` does this on Netlify/Cloudflare Pages; on other hosts add an equivalent rewrite.
