import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default async function NotFound({
  params,
}: {
  params: Promise<{ lang: string }> | { lang: string };
}) {
  const { lang } = "then" in params ? await params : params;
  const homeHref = lang === "ar" ? "/ar" : "/";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="mb-2 text-6xl font-bold">404</h1>
        <h2 className="mb-4 text-2xl font-semibold">Page not found</h2>
        <p className="mb-8 max-w-md text-muted-foreground">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It
          might have been moved or deleted.
        </p>
        <Button asChild>
          <Link href={homeHref}>
            <ArrowLeft className="ltr:mr-2 rtl:ml-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
