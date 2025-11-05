import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      defaultWorkspaceId: string;
    };
  }

  interface User {
    defaultWorkspaceId: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    defaultWorkspaceId: string;
  }
}
