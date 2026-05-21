import { redirect } from "next/navigation";

export default function RootPage({ params: { lang } }) {
  if (lang !== "en" && lang !== "ar") {
    redirect(`/`);
  }

  redirect("/");
}
