import { column, defineTable } from "astro:db";
import { User } from "./Auth.js";

export const CarAuction = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    url: column.text(),
    currentBid: column.number(),
    endsAt: column.date(),
    brand: column.text(),
    model: column.text(),
    year: column.number(),
    mileage: column.number({ optional: true }),
    fipePrice: column.number({ optional: true }),
  }
})

export const UserCarAuction = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    userId: column.text({ references: () => User.columns.id }),
    auctionId: column.number({ references: () => CarAuction.columns.id }),
  }
})