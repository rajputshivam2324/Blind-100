import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDB } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const db = await getDB();
        
        // Find or create user
        let user = await db.prepare('SELECT id FROM users WHERE email = ?').bind(session.user.email).first();
        if (!user) {
            const newId = crypto.randomUUID();
            await db.prepare(
                `INSERT INTO users (id, email, name, avatar_url) VALUES (?, ?, ?, ?)`
            ).bind(newId, session.user.email, session.user.name || null, session.user.image || null).run();
            user = { id: newId };
        }

        const { results } = await db
            .prepare(`SELECT problem_id FROM progress WHERE user_id = ? AND solved = 1`)
            .bind(user.id)
            .all();

        const solvedIds = results.map((row: any) => row.problem_id);
        return NextResponse.json({ solved: solvedIds });
    } catch (error) {
        console.error("Error fetching progress:", error);
        return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { problemId, solved } = await req.json();
        if (typeof problemId !== "number" || typeof solved !== "boolean") {
            return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
        }

        const db = await getDB();
        
        // Find or create user
        let user = await db.prepare('SELECT id FROM users WHERE email = ?').bind(session.user.email).first();
        if (!user) {
            const newId = crypto.randomUUID();
            await db.prepare(
                `INSERT INTO users (id, email, name, avatar_url) VALUES (?, ?, ?, ?)`
            ).bind(newId, session.user.email, session.user.name || null, session.user.image || null).run();
            user = { id: newId };
        }

        if (solved) {
            await db.prepare(
                `INSERT INTO progress (user_id, problem_id, solved, solved_at)
         VALUES (?, ?, 1, CURRENT_TIMESTAMP)
         ON CONFLICT(user_id, problem_id) DO UPDATE SET
           solved = 1,
           solved_at = CURRENT_TIMESTAMP`
            ).bind(user.id, problemId).run();
        } else {
            await db.prepare(
                `UPDATE progress
         SET solved = 0
         WHERE user_id = ? AND problem_id = ?`
            ).bind(user.id, problemId).run();
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error updating progress:", error);
        return NextResponse.json({ error: "Failed to update progress" }, { status: 500 });
    }
}
