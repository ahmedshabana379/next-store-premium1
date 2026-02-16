import { sign } from "crypto";
import NextAuth from "next-auth";
import Facebook from "next-auth/providers/facebook";
import GoogleProvider from "next-auth/providers/google";

const authConfig = {
    providers: [
        GoogleProvider({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET,
        }),
        Facebook ({
            clientId: process.env.AUTH_FACEBOOK_ID,
            clientSecret: process.env.AUTH_FACEBOOK_SECRET,
        }),
    ],
    secret: process.env.NEXTAUTH_SECRET,
    callbacks: {
        authorized: async ({ auth, request }: any) => {
            return !!auth?.user;
        }
    },
    pages: {
        signIn: "/signin",
    },
};

export const {
    auth,
    signIn,
    handlers: { GET, POST },
} = NextAuth(authConfig);