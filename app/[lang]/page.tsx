import { ArrowRight, Code2, Layers, Palette, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { getDictionary } from "./dictionaries";
import { Locale } from "./dictionaries";

// 1. Accept params as a Promise (Next.js 15 standard) or object (Next.js 14)
// Adjusting for standard Next.js 14/15 compatibility
export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: Locale }> | { lang: Locale };
}) {
  // Await params if it is a promise (Next.js 15)
  const { lang } = "then" in params ? await params : params;

  // 2. Fetch the dictionary
  const t = await getDictionary(lang);

  // 3. Create features array using translation keys
  const features = [
    {
      icon: Code2,
      title: t.features.items[0].title,
      description: t.features.items[0].description,
    },
    {
      icon: Palette,
      title: t.features.items[1].title,
      description: t.features.items[1].description,
    },
    {
      icon: Layers,
      title: t.features.items[2].title,
      description: t.features.items[2].description,
    },
    {
      icon: Zap,
      title: t.features.items[3].title,
      description: t.features.items[3].description,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation lang={lang} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-sm">
              {t.hero.badge}
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
              {t.hero.description}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg">
                {t.hero.getStarted}
                <ArrowRight className="ltr:ml-2 rtl:mr-2 h-4 w-4" />
              </Button>

              <Button asChild variant="outline" size="lg">
                <a
                  href="https://github.com/RolanaKamaria/next-template.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center">
                  {t.hero.viewGithub}
                </a>
              </Button>

              <Button asChild variant="ghost" size="lg">
                <Link href={`/${lang}/login`} className="flex items-center">
                  {t.nav.login}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t border-border bg-muted/30 py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {t.features.title}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t.features.description}
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <Card key={index} className="border-border/50 bg-background">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-muted/30 p-8 text-center md:p-12">
              <h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">
                {t.cta.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{t.cta.description}</p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button size="lg">
                  {t.cta.startBuilding}
                  <ArrowRight className="ltr:ml-2 rtl:mr-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg">
                  {t.cta.learnMore}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
