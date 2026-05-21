import Link from "next/link"

interface FooterLink {
  title: string
  href: string
}

interface FooterSection {
  title: string
  links: FooterLink[]
}

interface FooterProps {
  sections?: FooterSection[]
  logo?: React.ReactNode
  copyright?: string
  lang?: string
}

const getDefaultSections = (lang: string): FooterSection[] => [
  {
    title: lang === "ar" ? "المنتج" : "Product",
    links: [
      { title: lang === "ar" ? "المميزات" : "Features", href: "/features" },
      { title: lang === "ar" ? "الأسعار" : "Pricing", href: "/pricing" },
      { title: lang === "ar" ? "سجل التغييرات" : "Changelog", href: "/changelog" },
    ],
  },
  {
    title: lang === "ar" ? "الشركة" : "Company",
    links: [
      { title: lang === "ar" ? "من نحن" : "About", href: "/about" },
      { title: lang === "ar" ? "المدونة" : "Blog", href: "/blog" },
      { title: lang === "ar" ? "الوظائف" : "Careers", href: "/careers" },
    ],
  },
  {
    title: lang === "ar" ? "الموارد" : "Resources",
    links: [
      { title: lang === "ar" ? "التوثيق" : "Documentation", href: "/docs" },
      { title: lang === "ar" ? "مركز المساعدة" : "Help Center", href: "/help" },
      { title: lang === "ar" ? "اتصل بنا" : "Contact", href: "/contact" },
    ],
  },
  {
    title: lang === "ar" ? "قانوني" : "Legal",
    links: [
      { title: lang === "ar" ? "الخصوصية" : "Privacy", href: "/privacy" },
      { title: lang === "ar" ? "الشروط" : "Terms", href: "/terms" },
      { title: lang === "ar" ? "ملفات تعريف الارتباط" : "Cookies", href: "/cookies" },
    ],
  },
]

export function Footer({
  sections,
  logo,
  copyright = `© ${new Date().getFullYear()} YourBrand. All rights reserved.`,
  lang = "en",
}: FooterProps) {
  const footerSections = sections || getDefaultSections(lang);
  const getLocalizedHref = (href: string) => {
    if (lang === "ar") {
      return href === "/" ? "/ar" : `/ar${href}`
    }
    return href
  }
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Logo and Description */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            {logo ?? (
              <span className="text-xl font-bold tracking-tight">
                YourBrand
              </span>
            )}
            <p className="mt-4 text-sm text-muted-foreground">
              {lang === "ar" ? "نبني المستقبل، مشروعاً تلو الآخر." : "Building the future, one project at a time."}
            </p>
          </div>

          {/* Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 text-sm font-semibold">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={getLocalizedHref(link.href)}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">{copyright}</p>
          <div className="flex items-center gap-4">
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Twitter"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="GitHub"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="LinkedIn"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
