# Matcha Brew & Bake

One-page website. Next.js (App Router), TypeScript, Tailwind CSS, Motion.

```bash
npm install
npm run dev      # preview at http://localhost:3000
npm run build    # production build
```

Deploys to Vercel as is, with no environment variables.

## Editing

**Prices and menu items:** `public/menu.json`. Change `price`, or set `soldOut` to `true` or `false`.
`description` shows as the availability note. Items named `(12 oz)` and `(16 oz)` join into one card by themselves.

**Hours, phone, address, links, map pin:** `lib/site.ts`. If you change the hours, change both the numbers
(they drive the "Open now" pill) and the text label. The short lines in the "Here by day" block in
`components/place.tsx` also mention the hours.

**Café photos:** replace a file in `public/gallery` and keep the same file name.
Captions and descriptions are in `lib/gallery.ts`.

**Dish photos:** put a JPG in `public/images/<category>/` and set the item's `image` in `menu.json`,
for example `"images/tea/salabat.jpg"`. It moves from the text list to the photo cards.

**Featured six and mood picker:** `FAVORITES` and `moods` in `lib/menu.ts`.

**Share image:** `app/opengraph-image.jpg` (1200 x 630).

After any edit, redeploy so the change goes live.
