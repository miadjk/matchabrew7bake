/** Café photos. To swap one, replace the file in public/gallery with the same name. */
const g = (file: string) => `/gallery/${file}.jpg`;

export const photos = {
  hero: {
    src: g("matcha-in-hand"),
    alt: "A hand holding a matcha frappe in front of the café's painted leaf wall",
  },
  storefrontDay: {
    src: g("storefront-day"),
    alt: "Matcha Brew & Bake shop front in daylight, with the logo sign above glass doors",
  },
  storefrontNight: {
    src: g("storefront-night"),
    alt: "Matcha Brew & Bake shop front lit up at night, with tables outside",
  },
};

export const placePhotos = [
  {
    src: g("interior-full"),
    alt: "The whole dining room, with wooden tables on both sides leading to the counter",
    caption: "Come in, pick a table",
  },
  {
    src: g("interior-mural"),
    alt: "Wooden tables and grey chairs beside a wall painted with large leaves",
    caption: "The leaf mural",
  },
  {
    src: g("counter"),
    alt: "The counter with a pastry display, and coffee cups painted on the wall beside it",
    caption: "Order here, peek at the pastries",
  },
  {
    src: g("window-seats"),
    alt: "Tables by the glass front, with daylight coming in from the highway",
    caption: "Seats by the window",
  },
];

/**
 * The scrapbook. `x` and `y` place each photo on the desktop wall, in percent.
 * `w` is its width in percent, `tilt` its angle in degrees.
 */
export const snaps = [
  { src: g("matcha-pour"), alt: "Bright green matcha being poured into a white cup", caption: "watch it swirl", x: 2, y: 2, w: 20, tilt: -4 },
  { src: g("interior-tables"), alt: "Wooden tables under the painted Matcha wall", caption: "best seat in the house", x: 25.5, y: 5, w: 23, tilt: 2 },
  { src: g("matcha-pair"), alt: "Two layered matcha drinks side by side on a wooden tray", caption: "one for you, one for me", x: 53, y: 1.5, w: 21, tilt: -2 },
  { src: g("iced-coffee-in-hand"), alt: "A hand holding an iced coffee against the leaf mural", caption: "one more sip", x: 78, y: 4.5, w: 19.5, tilt: 4 },
  { src: g("wall-frames"), alt: "Vintage coffee posters on the wall beside a hanging plant", caption: "wall goals", x: 1.5, y: 35.5, w: 22, tilt: 3 },
  { src: g("frappe-pair"), alt: "Two frappes topped with cream and caramel drizzle", caption: "extra drizzle, please", x: 27.5, y: 40, w: 19.5, tilt: -3 },
  { src: g("matcha-wall"), alt: "Painted wall that defines matcha as the tea that sparks joy", caption: "the wall says it all", x: 51, y: 36.5, w: 23, tilt: 2.5 },
  { src: g("iced-coffee-pair"), alt: "Two iced coffees on a table with a pot of red flowers between them", caption: "coffee date", x: 77.5, y: 38, w: 20, tilt: -3 },
  { src: g("burnt-matcha-cheesecake"), alt: "A sliced matcha cheesecake on a round wooden board", caption: "save me a slice", x: 3, y: 66, w: 20.5, tilt: -2.5 },
  { src: g("outdoor-seating-night"), alt: "Folding chairs and a table outside the shop at night", caption: "late night table", x: 28, y: 71, w: 20, tilt: 3 },
  { src: g("hot-cup"), alt: "A hot takeaway cup next to a bamboo whisk and a bowl of matcha powder", caption: "slow and warm", x: 52.5, y: 72, w: 22, tilt: -2 },
];
