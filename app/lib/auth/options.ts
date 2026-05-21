import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { makeRequest } from "@/lib/request";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        return { ...token, ...user } as any;
      }
      return token;
    },
    async session({ session, token }) {
      session.user = token as any;
      return session;
    },
  },
  providers: [
    CredentialsProvider({
      credentials: {
        email: {},
        password: {},
        token_device: {},
      },
      async authorize(credentials) {
        const postdata = {
          email: credentials?.email,
          password: credentials?.password,
        };

        const { data, error } = await makeRequest(`/login`, postdata);

        if (error) {
          throw new Error(error);
        }

        return {
          ...data,
        };
      },
    }),
  ],
};
