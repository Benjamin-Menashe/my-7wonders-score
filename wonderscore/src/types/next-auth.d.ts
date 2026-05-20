import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      displayName?: string;
      isGuest?: boolean;
    };
  }
  interface User {
    id: string;
    displayName?: string;
    isGuest?: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    displayName?: string;
    isGuest?: boolean;
  }
}
