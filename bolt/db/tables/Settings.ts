import { column, defineTable } from 'astro:db';

export const Settings = defineTable({
    columns: {
        key: column.text({ optional: false, unique: true }),
        value: column.text({ optional: true }),
    }
});