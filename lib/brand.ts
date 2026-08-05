import { siteConfig } from "@/content/site-config";

export const brandInfo = {
  name: siteConfig.company.name,
  tagline: siteConfig.company.tagline,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
  socials: siteConfig.socials,
};

export const brandAddress = {
  streetAddress: "14B Herbert Macaulay Way",
  addressLocality: "Yaba, Lagos",
  addressRegion: "Lagos",
  addressCountry: "NG",
};
