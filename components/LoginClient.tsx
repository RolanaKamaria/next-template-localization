"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import ThreeDots from "@/components/Shared/ThreeDots";
import LinkComponent from "@/components/Shared/LinkComponent";
import React from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface CustomUser {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  roles: string[];
  permissions: string[];
  [key: string]: any;
}

declare module "next-auth" {
  interface Session {
    user: CustomUser;
  }

  interface User extends CustomUser {}
}

const ROLE_REDIRECTS: Record<string, string> = {
  admin: "/",
  default: "/",
};

interface Props {
  t: any;
  lang: string;
}

const LogInClient: React.FC<Props> = ({ t, lang }) => {
  const { data: session, status } = useSession();

  if (status === "authenticated" && session?.user) {
    const userRole = session.user.roles[0];
    const userPermission = session.user.permissions[0];

    const targetPath = ROLE_REDIRECTS[userRole] || ROLE_REDIRECTS.default;
    redirect(targetPath);
  }

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [emailError, setEmailError] = useState<boolean>(false);
  const [pwdError, setPwdError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [msg, setMsg] = useState<string>("");

  const handleLogIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setEmailError(false);
    setPwdError(false);
    setMsg("");

    if (!email || !password) {
      setEmailError(!email);
      setPwdError(!password);
      return;
    }

    setLoading(true);

    try {
      const response = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (response?.error) {
        setMsg(response.error);
      }
    } catch (error) {
      console.error("Login error:", error);
      setMsg("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const logoText = process.env.NEXT_PUBLIC_TYPO;
  const logoImage = process.env.NEXT_PUBLIC_LOGOLINK;

  const getLocalizedHref = (href: string) => {
    if (lang === "ar") {
      return href === "/" ? "/ar" : `/ar${href}`;
    }
    return href;
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navigation lang={lang} />
      <main className="flex-1">
        <section className="container mx-auto max-w-7xl px-4 py-20">
          <div className="mx-auto max-w-md">
            <Card className="p-6">
              <CardHeader>
                {logoText ? (
                  <h1 className="text-2xl font-semibold text-center">
                    {logoText}
                  </h1>
                ) : (
                  logoImage && (
                    <div className="flex justify-center">
                      <Image
                        src={logoImage}
                        width={100}
                        height={100}
                        alt="logo"
                      />
                    </div>
                  )
                )}
                <CardTitle className="mt-4 text-center">{t.auth.login.title}</CardTitle>
                <CardDescription className="text-center">
                  {t.auth.login.description}
                </CardDescription>
              </CardHeader>

              <form onSubmit={handleLogIn} className="mt-6 flex flex-col gap-4">
                <input
                  type="text"
                  placeholder={t.auth.login.emailPlaceholder}
                  className={`w-full rounded-md border px-3 py-2 bg-transparent text-foreground ${
                    emailError ? "border-red-500" : "border-border"
                  }`}
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setEmail(e.target.value);
                    setEmailError(false);
                  }}
                />

                <input
                  type="password"
                  placeholder={t.auth.login.passwordPlaceholder}
                  className={`w-full rounded-md border px-3 py-2 bg-transparent text-foreground ${
                    pwdError ? "border-red-500" : "border-border"
                  }`}
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setPassword(e.target.value);
                    setPwdError(false);
                  }}
                />

                <div className="flex justify-end">
                  <LinkComponent
                    href={getLocalizedHref("/forgotPassword")}
                    className="text-sm text-muted-foreground hover:underline">
                    {t.auth.login.forgotPassword}
                  </LinkComponent>
                </div>

                {msg && (
                  <div className="text-red-600 text-sm text-center">{msg}</div>
                )}

                <Button type="submit" className="w-full">
                  {!loading ? t.auth.login.submit : <ThreeDots />}
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                  {t.auth.login.noAccountText}{" "}
                  <Link
                    href={getLocalizedHref("/register")}
                    className="font-semibold text-primary hover:underline">
                    {t.auth.login.createOne}
                  </Link>
                </div>
              </form>
            </Card>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
};

export default LogInClient;
