/**
 * Everything about the café that might change lives here.
 * Edit a value, save, and the whole site follows.
 */
export const site = {
  name: "Matcha Brew & Bake",
  title: "Matcha Brew & Bake | Matcha café in Mati City",
  description:
    "Matcha, coffee, frappes, waffles, pasta and rice bowls in Dahican, Mati City, Davao Oriental. Open daily, 11:00 AM to 12:00 midnight.",

  address: {
    street: "Dahican, National Highway",
    city: "Mati City",
    province: "Davao Oriental",
    country: "PH",
    landmark: "Fronting D'Coastal Compound",
  },

  /**
   * Opening hours, in 24-hour Manila time. 24 means midnight.
   * If you change these numbers, change the text labels too.
   */
  hours: {
    open: 11,
    close: 24,
    label: "11:00 AM to 12:00 midnight",
    opensLabel: "11 AM",
  },

  phone: { label: "0930 433 9852", href: "tel:+639304339852" },
  facebook: "https://www.facebook.com/profile.php?id=61560723189147",
  messenger: "https://m.me/61560723189147",

  delivery: {
    hours: "10:30 AM to 12:00 midnight",
    fee: "Fee starts at ₱50",
  },

  map: {
    /** What Google Maps searches for while there is no exact pin. */
    query: "Matcha Brew & Bake Mati, Dahican, Mati City, Davao Oriental",

    /**
     * >>> PASTE THE EXACT MAP PIN HERE <<<
     *
     * 1. Open Google Maps and find the shop.
     * 2. Right-click the exact spot (on a phone, press and hold it).
     * 3. Copy the two numbers that appear. They look like "6.1234, 126.1234".
     * 4. Paste them between the quotes below.
     *
     * Both the map and the "Get directions" buttons will then use the pin.
     * Leave it empty ("") to use the search above instead.
     *
     * The pin below is on the National Highway, right in front of D'Coastal Compound.
     */
    pin: "6.94525, 126.25370",
  },
} as const;

const mapTarget = encodeURIComponent(site.map.pin || site.map.query);

export const mapEmbedUrl = `https://www.google.com/maps?q=${mapTarget}&z=18&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapTarget}`;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "place", label: "The Place" },
  { id: "snaps", label: "Snaps" },
  { id: "visit", label: "Visit" },
] as const;

/** The header leaves Snaps out. It still has its section and a footer link. */
export const headerLinks = navLinks.filter((link) => link.id !== "snaps");
