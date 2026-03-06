import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function getDB() {
    const { env } = await getCloudflareContext();
    // @ts-ignore
    return env.DB as D1Database;
}
