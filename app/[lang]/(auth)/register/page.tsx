import { getDictionary } from "../../dictionaries";
import type { Locale } from "../../dictionaries";
import RegisterClient from "../../../../components/RegisterClient";

export default async function Page({
  params,
}: {
  params: Promise<{ lang: Locale }> | { lang: Locale };
}) {
  const { lang } = "then" in params ? await params : params;
  const t = await getDictionary(lang);
  return <RegisterClient t={t} lang={lang} />;
}
