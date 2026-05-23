import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface User {
    id: string;
    user: UserDataI;
    token: string;
  }

  interface UserDataI {
    name: string;
    email: string;
      id: string;
    role: string;
  }
   interface Session {
    user: UserDataI;
    token: string; 
  }
}

declare module "next-auth/jwt" {
  /** Returned by the jwt callback and getToken, when using JWT sessions */
  interface JWT {
    user: UserDataI;
    token: string;
  }
}