import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  trustHost: true,

  callbacks: {
    async jwt({ token }) {
      return token;
    },
    async session({ session, token }) {
      // By default NextAuth includes email. If you need a reliable ID, you can use token.sub.
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },

  pages: {
    signIn: "/",
  },
});