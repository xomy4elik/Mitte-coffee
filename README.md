# Mitte — Interactive 3D Specialty Coffee Shop

A modern, cozy, and interactive single-page website template for a specialty coffee shop named **Mitte**. Built with a warm Scandinavian-meets-Japanese aesthetic (natural cedar wood, oatmeal, and soft matte espresso tones).

## Key Features

- **Interactive 3D Drink Carousel (Three.js):** Rotate the 3D cup 180° horizontally to seamlessly morph between **13 specialty menu items** (Cappuccino, Flat White, Lavender Raf, Matcha Tonic, Espresso Tonic Yuzu, Pistachio Croissant, Basque Cheesecake, and more).
- **Dynamic Customization:** Switch alternative milk options (Oat, Almond, Coconut, Pea, Regular) and see real-time price updates.
- **Instant Messenger Ordering:** Slide-out order cart that generates a ready-to-send order message directly for **Telegram** or **WhatsApp**.
- **Easy One-Place Configuration:** All contact details and phone numbers are stored in a single `SITE_CONFIG` block at the top of `main.js`.
- **Zero External Dependencies:** All 3D geometries are procedurally generated, and fonts/libraries are bundled locally for fast loading.

## Tech Stack

- **HTML5 & CSS3** (Custom responsive grid, glassmorphism, matte textures)
- **Vanilla JavaScript (ES6+)**
- **Three.js** (Procedural 3D models, lighting, and smooth 180° morph transitions)

## How to Customize Contacts

Open `main.js` and edit the `SITE_CONFIG` object at the very top of the file:

```javascript
const SITE_CONFIG = {
  phone: "+79000000000", // Change to your Telegram/WhatsApp number
  // ...
};
## Notes
- This is a concept website template with placeholder contact details.
- Interior and table visuals (`cafe.png`, `table.png`) were generated with AI.
