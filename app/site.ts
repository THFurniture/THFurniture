export const siteName = "Thu Furniture";
export const siteDescription = "A Vancouver furniture collection with made-to-order pieces and upholstery options.";
export const siteOrigin = "https://www.thufurniture.ca";

export const publicPages = [
  { path: "/", file: "routes/home.tsx", title: "Home" },
  { path: "/catalog", file: "routes/catalog.tsx", title: "Catalog" },
  { path: "/custom-made", file: "routes/custom-made.tsx", title: "Custom made" },
  { path: "/contact", file: "routes/contact.tsx", title: "Contact" },
  { path: "/terms", file: "routes/terms.tsx", title: "Terms" },
  { path: "/privacy", file: "routes/privacy.tsx", title: "Privacy" },
] as const;
