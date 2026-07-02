import { defineDb } from 'astro:db';
import { CarAuction, UserCarAuction } from './tables/CarAuction';
import { Account, Session, User, Verification } from './tables/Auth';
import { Settings } from './tables/Settings';

export default defineDb({
  tables: { CarAuction, UserCarAuction, User, Session, Account, Verification, Settings }
});
