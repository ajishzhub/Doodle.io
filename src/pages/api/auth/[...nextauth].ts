import NextAuth from "next-auth";
import type { Session } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import prisma from "@/lib/prisma";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session }: { session: Session }) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email as string },
      });

      if (session.user && user) {
        session.user.id = user.id; // 👈 Attach DB ID to session
      }

      return session;
    },
  },
};

export default NextAuth(authOptions);
