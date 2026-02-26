import { NextAuthOptions, DefaultSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Define custom session types
declare module "next-auth" {
    interface Session extends DefaultSession {
        user: {
            id: string;
            role: string;
        } & DefaultSession["user"];
    }

    interface User {
        role?: string;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        role?: string;
    }
}

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Dummy Login",
            credentials: {
                email: { label: "Email", type: "text" },
                role: { label: "Role", type: "text" }
            },
            async authorize(credentials) {
                if (credentials?.email) {
                    return {
                        id: "dummy-user-id-" + Math.random().toString(36).substr(2, 9),
                        name: credentials.email.split('@')[0].replace(/[^a-zA-Z]/g, ' '),
                        email: credentials.email,
                        role: credentials.role || "Admin",
                    };
                }
                return null;
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role;
                (session.user as any).id = token.id;
            }
            return session;
        },
    },

    pages: {
        signIn: "/", // Redirect to home where the login modal will appear
    },
    secret: process.env.NEXTAUTH_SECRET,
};
