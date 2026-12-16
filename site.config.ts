/**
 * Site Configuration — Single source of truth for brand customization.
 *
 * When cloning this template for a new client:
 * 1. Update the values below to match the client's brand.
 * 2. Update the @theme block in app/globals.css.
 * 3. Update font imports in app/layout.tsx if changing fonts.
 */

export const siteConfig = {
  brand: {
    name: "Wave Empire",
    tagline: "Music & entertainment",
    description:
      "A music label and entertainment collective pushing genre-blending sounds from Mauritius.",
    url: "https://waveempire.mu",
  },

  colors: {
    background: "#000000",
    foreground: "#ffffff",
    accent: "#ffffff",
  },

  fonts: {
    sans: "Poppins",
  },

  contact: {
    email: "info@waveempire.mu",
    phone: "+230 5XXX XXXX",
    location: "Mauritius",
  },

  studioCredit: {
    studioName: "VISH studio",
    studioUrl: "https://www.vish.studio",
    tagline:
      "A Mauritius-based studio building immersive digital experiences for music and entertainment brands.",
    services: ["Creative direction", "Website design", "Digital experience"],
  },
};

export type SiteConfig = typeof siteConfig;
