import { db, eq, Settings } from "astro:db";

export async function getCrawlerEndpoint() {
    const crawlerEndpoint = await db.select().from(Settings).where(
        eq(Settings.key, 'crawlerAddress')
    );

    return crawlerEndpoint.length > 0 ? crawlerEndpoint[0].value || null : null;
};