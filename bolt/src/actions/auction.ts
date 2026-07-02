import { z } from "astro/zod";
import { ActionError, defineAction } from "astro:actions";
import { getCrawlerEndpoint } from "../lib/crawler";
import { CarAuction, UserCarAuction, and, db, eq } from "astro:db";
import { auth } from "../lib/auth";

const AuctionDataType = z.object({
    currentBid: z.number(),
    endDate: z.string(),
    car: z.object({
        brand: z.string(),
        model: z.string(),
        year: z.number(),
        mileage: z.number(),
        fipe: z.number(),
    })
});

const validateSession = async (context: any) => {
    const session = await auth.api.getSession({ headers: context.request.headers });
    if (!session) {
        throw new ActionError({
            code: "UNAUTHORIZED",
            message: "No valid session found.",
        })
    }
    if (session.session.expiresAt < new Date()) {
        throw new ActionError({
            code: "UNAUTHORIZED",
            message: "No valid session found.",
        })
    }
    return session;
}

const addAuction = defineAction({
    input: z.object({
        url: z.string().url(),

    }),

    handler: async (input, context) => {
        const session = await validateSession(context);
        if (!session.user) {
            throw new ActionError({
                code: "UNAUTHORIZED",
                message: "No valid session found.",
            })
        }

        const existing = await db.select().from(CarAuction).where(eq(CarAuction.url, input.url)).get();
        if (existing) {
            const userAuctionLink = await db.select().from(UserCarAuction)
                .where(and(
                    eq(UserCarAuction.userId, session.user.id),
                    eq(UserCarAuction.auctionId, existing.id)
                ))
                .get();
            if (userAuctionLink) {
                throw new ActionError({
                    code: "CONFLICT",
                    message: "You have already linked this auction.",
                });
            }
            const insertResult = await db.insert(UserCarAuction).values({
                userId: session.user.id,
                auctionId: existing.id,
            }).returning();
            return insertResult;
        }

        const crawlerEndpoint = await getCrawlerEndpoint() + "/auction";
        const query = new URLSearchParams({ url: input.url });
        const fullUrl = `${crawlerEndpoint}?${query.toString()}`;

        const response = await fetch(fullUrl, { method: "GET" });
        if (!response.ok) {
            const body = await response.text().then((text) => text.replace(/\n/g, ''));
            throw new Error(`Failed to add auction: ${body}`);
        }

        const auctionData = await response.json();
        const parsedData = AuctionDataType.safeParse(auctionData);
        if (!parsedData.success) {
            throw new Error(`Invalid auction data received from crawler.`);
        }

        const auctionObject = {
            url: input.url,
            currentBid: parsedData.data.currentBid,
            endsAt: new Date(parsedData.data.endDate.replace(" ", "T")),
            brand: parsedData.data.car.brand,
            model: parsedData.data.car.model,
            year: parsedData.data.car.year,
            mileage: parsedData.data.car.mileage,
            fipePrice: parsedData.data.car.fipe,
        }

        const newAuction = await db.insert(CarAuction).values(auctionObject).returning();
        const userAuctionLink = await db.insert(UserCarAuction).values({
            userId: session.user.id,
            auctionId: newAuction[0].id,
        }).returning();

        return newAuction;
    },
})

const getAuctions = defineAction({
    input: z.object({}).optional(),
    handler: async (input, context) => {
        const session = await validateSession(context);
        if (!session.user) {
            throw new ActionError({
                code: "UNAUTHORIZED",
                message: "No valid session found.",
            })
        }
        const userAuctions = await db.select()
            .from(UserCarAuction)
            .where(eq(UserCarAuction.userId, session.user.id))
            .innerJoin(CarAuction, eq(UserCarAuction.auctionId, CarAuction.id))
            .all();
        return userAuctions.map(ua => ua.CarAuction);
    },
});

const removeAuction = defineAction({
    input: z.object({
        auctionId: z.number(),
    }),
    handler: async (input, context) => {
        const session = await validateSession(context);
        if (!session.user) {
            throw new ActionError({
                code: "UNAUTHORIZED",
                message: "No valid session found.",
            })
        }

        const userAuctionLink = await db.select().from(UserCarAuction)
            .where(and(
                eq(UserCarAuction.userId, session.user.id),
                eq(UserCarAuction.auctionId, input.auctionId)
            ))
            .get();

        if (!userAuctionLink) {
            throw new ActionError({
                code: "NOT_FOUND",
                message: "Auction link not found for this user.",
            });
        }

        await db.delete(UserCarAuction)
            .where(eq(UserCarAuction.id, userAuctionLink.id))
            .run();

        const remainingLinks = await db.select().from(UserCarAuction)
            .where(eq(UserCarAuction.auctionId, input.auctionId))
            .all();

        if (remainingLinks.length === 0) {
            await db.delete(CarAuction)
                .where(eq(CarAuction.id, input.auctionId))
                .run();
        }

        return { success: true };
    }
});

export const auction = {
    addAuction,
    getAuctions,
    removeAuction,
}