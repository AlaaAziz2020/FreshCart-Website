
import {jwtDecode} from "jwt-decode";
import { mergeProps } from '@base-ui/react/merge-props';
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
    pages:{
        signIn:"/signin"
    },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
          method: "POST",
          body: JSON.stringify(credentials),
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();
        console.log(data);
        if (data.message == "success") {
            type DecodedToken = {
    id: string;
  };
            // const decodedToken = jwtDecode(data.token);
            const decodedToken = jwtDecode<DecodedToken>(data.token); 
            console.log(decodedToken,"decoded token");
 return {
            id: decodedToken.id,
            user: data.user,
            token: data.token,
          };
} else {
  // error
  throw new Error(data.message || "Something Went Wrong")
}

        return null;
      },
    }),
  ],
callbacks: {
  async jwt({ token, user }) {
    if (user) {
      token.user = {
        ...user.user,
           id: user.id
      };
      token.token = user.token;
    }
    return token;
  },

  async session({ session, token }) {
    if (token) {
      session.user = token.user;
        session.token = token.token as string;
    }
    return session;
  },
},
};