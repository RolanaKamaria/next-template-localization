import { getDictionary } from "../../dictionaries";
import type { Locale } from "../../dictionaries";
import LoginClient from "../../../../components/LoginClient";

export default async function Page({
  params,
}: {
  params: Promise<{ lang: Locale }> | { lang: Locale };
}) {
  const { lang } = "then" in params ? await params : params;
  const t = await getDictionary(lang);
  return <LoginClient t={t} lang={lang} />;
}
