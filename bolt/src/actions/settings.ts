import { db, Settings } from 'astro:db';
import { defineAction } from 'astro:actions';
import { z } from 'astro/zod';

export const getSettings = defineAction({
    handler: async () => {
        const settings = await db.select().from(Settings).all();
        const result: Record<string, string | null> = {};
        for (const s of settings) {
            result[s.key] = s.value;
        }
        return result;
    },
});

export const updateSettings = defineAction({
    input: z.object({
        crawlerAddress: z.string().optional(),
    }),
    handler: async ({ crawlerAddress }: { crawlerAddress?: string }) => {
        if (crawlerAddress !== undefined) {
            await db
                .insert(Settings)
                .values({ key: 'crawlerAddress', value: String(crawlerAddress) })
                .onConflictDoUpdate({
                    target: Settings.key,
                    set: { value: String(crawlerAddress) },
                });
        }
        const settings = await db.select().from(Settings).all();
        const result: Record<string, string | null> = {};
        for (const s of settings) {
            result[s.key] = s.value;
        }
        return result;
    },
});

export const settings = {
    getSettings,
    updateSettings,
}