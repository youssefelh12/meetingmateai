import { PrismaAdapter } from "@auth/prisma-adapter";
import { NextAuthOptions } from "next-auth";
import EmailProvider from "next-auth/providers/email";
import { prisma } from "./db";
import { sendMagicLink } from "./email";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    EmailProvider({
      async sendVerificationRequest({ identifier, url }) {
        await sendMagicLink({ email: identifier, url });
      }
    })
  ],
  session: {
    strategy: "database"
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.defaultWorkspaceId = (user as any).defaultWorkspaceId;
      }
      return token;
    },
    async session({ session, token, user }) {
      if (session.user) {
        session.user.id = (token.id as string) ?? user?.id ?? "";
        session.user.defaultWorkspaceId = (token.defaultWorkspaceId as string) ?? (user as any)?.defaultWorkspaceId ?? "";
      }
      return session;
    }
  }
};
