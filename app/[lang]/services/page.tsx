import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { getDictionary } from "../dictionaries";
import type { Locale } from "../dictionaries";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: Locale }> | { lang: Locale };
}) {
  const { lang } = "then" in params ? await params : params;
  const t = await getDictionary(lang);

  const plans = [
    {
      name: t.services.starter.name,
      price: t.services.starter.price,
      description: t.services.starter.description,
      features: t.services.starter.features,
    },
    {
      name: t.services.pro.name,
      price: t.services.pro.price,
      description: t.services.pro.description,
      features: t.services.pro.features,
      popular: t.services.pro.popular,
    },
    {
      name: t.services.enterprise.name,
      price: t.services.enterprise.price,
      description: t.services.enterprise.description,
      features: t.services.enterprise.features,
    },
  ];
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation lang={lang} />

      <main className="flex-1">
        <section className="container mx-auto max-w-7xl px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
              {t.services.description}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t.services.subtitle}
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={
                  plan.popular
                    ? "relative border-primary shadow-lg"
                    : "border-border"
                }>
                {plan.popular && (
                  <div className="absolute -top-3 ltr:left-1/2 rtl:right-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    {t.services.mostPopular}
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}>
                    {t.services.getStarted}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
