import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { getDB } from "./lib/db";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  trustHost: true,

  callbacks: {
    async jwt({ token, user }) {
      // 'user' is only populated on the very first sign-in
      if (user && user.email) {
        try {
          const db = await getDB();
          const existingUser = await db.prepare('SELECT id FROM users WHERE email = ?').bind(user.email).first();

          if (existingUser) {
            token.sub = existingUser.id as string;
            // Best-effort update profile info
            await db.prepare('UPDATE users SET name = ?, avatar_url = ? WHERE id = ?')
              .bind(user.name || null, user.image || null, existingUser.id).run();
          } else {
            const newId = user.id || crypto.randomUUID();
            await db.prepare(
              `INSERT INTO users (id, email, name, avatar_url) VALUES (?, ?, ?, ?)`
            ).bind(newId, user.email, user.name || null, user.image || null).run();
            token.sub = newId;
          }
        } catch (e) {
          console.error("JWT sync error:", e);
        }
      }
      return token;
    },
    async session({ session, token }) {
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