import { Users, Target, Award } from "lucide-react";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { getDictionary } from "../dictionaries";
import type { Locale } from "../dictionaries";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: Locale }> | { lang: Locale };
}) {
  const { lang } = "then" in params ? await params : params;
  const t = await getDictionary(lang);
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation lang={lang} />

      <main className="flex-1">
        {/* Hero */}
        <section className="container mx-auto max-w-7xl px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
              {t.about.title}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t.about.description}
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="border-t border-border bg-muted/30 py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-12 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">
                  {t.about.values.community.title}
                </h3>
                <p className="text-muted-foreground">
                  {t.about.values.community.description}
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">
                  {t.about.values.quality.title}
                </h3>
                <p className="text-muted-foreground">
                  {t.about.values.quality.description}
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">
                  {t.about.values.innovation.title}
                </h3>
                <p className="text-muted-foreground">
                  {t.about.values.innovation.description}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
