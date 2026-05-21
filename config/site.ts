import type { SiteConfig } from "@/types"

export const siteConfig: SiteConfig = {
  name: "YourBrand",
  description: "A modern Next.js template with TypeScript and Tailwind CSS",
  url: "https://yourdomain.com",
  ogImage: "https://yourdomain.com/og.jpg",
  links: {
    twitter: "https://twitter.com/yourbrand",
    github: "https://github.com/yourbrand",
    linkedin: "https://linkedin.com/company/yourbrand",
  },
}

export const navItems = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Services", href: "/services" },
  { title: "Contact", href: "/contact" },
]
