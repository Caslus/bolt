import { db, CarAuction, Settings, UserCarAuction, User, eq } from 'astro:db';
import { auth } from '../src/lib/auth';

function futureDate({ minutes = 0, hours = 0, days = 0 }) {
	const d = new Date();
	d.setSeconds(d.getSeconds() + 10);
	d.setMinutes(d.getMinutes() + minutes);
	d.setHours(d.getHours() + hours);
	d.setDate(d.getDate() + days);
	return d;
}

async function populateCarAuctions() {
	await db.insert(CarAuction).values([
		{
			id: 1,
			url: 'https://www.example.com/car1',
			currentBid: 15000,
			endsAt: futureDate({ minutes: 2 }),
			brand: 'Toyota',
			model: 'Corolla',
			year: 2018,
			mileage: 30000,
			fipePrice: 18000,
		},
		{
			id: 2,
			url: 'https://www.example.com/car2',
			currentBid: 22000,
			endsAt: futureDate({ minutes: 10 }),
			brand: 'Honda',
			model: 'Civic',
			year: 2019,
			mileage: 25000,
			fipePrice: 24000,
		},
		{
			id: 3,
			url: 'https://www.example.com/car3',
			currentBid: 30000,
			endsAt: futureDate({ hours: 2 }),
			brand: 'Ford',
			model: 'Mustang',
			year: 2020,
			mileage: 15000,
			fipePrice: 35000,
		},
		{
			id: 4,
			url: 'https://www.example.com/car4',
			currentBid: 18000,
			endsAt: futureDate({ hours: 5 }),
			brand: 'Chevrolet',
			model: 'Onix',
			year: 2021,
			mileage: 10000,
			fipePrice: 20000,
		},
		{
			id: 5,
			url: 'https://www.example.com/car5',
			currentBid: 35000,
			endsAt: futureDate({ days: 2 }),
			brand: 'BMW',
			model: '320i',
			year: 2022,
			mileage: 8000,
			fipePrice: 40000,
		},
		{
			id: 6,
			url: 'https://www.example.com/car6',
			currentBid: 27000,
			endsAt: futureDate({ days: 7 }),
			brand: 'Audi',
			model: 'A3',
			year: 2023,
			mileage: 5000,
			fipePrice: 42000,
		},
		{
			id: 7,
			url: 'https://www.example.com/car7',
			currentBid: 12000,
			endsAt: futureDate({ minutes: 30 }),
			brand: 'Fiat',
			model: 'Uno',
			year: 2017,
			mileage: 60000,
			fipePrice: 14000,
		},
		{
			id: 8,
			url: 'https://www.example.com/car8',
			currentBid: 19500,
			endsAt: futureDate({ hours: 1, minutes: 15 }),
			brand: 'Volkswagen',
			model: 'Golf',
			year: 2016,
			mileage: 40000,
			fipePrice: 21000,
		},
	]);

	const testUser = await db.select().from(User).where(eq(User.email, 'teste@teste.com')).limit(1).then(res => res[0]);

	await db.insert(UserCarAuction).values([
		{ userId: testUser.id, auctionId: 1 },
		{ userId: testUser.id, auctionId: 2 },
		{ userId: testUser.id, auctionId: 3 },
		{ userId: testUser.id, auctionId: 4 },
		{ userId: testUser.id, auctionId: 5 },
		{ userId: testUser.id, auctionId: 6 },
		{ userId: testUser.id, auctionId: 7 },
		{ userId: testUser.id, auctionId: 8 },
	]);
}

async function populateSettings() {
	await db.insert(Settings).values([
		{ key: 'crawlerAddress', value: 'http://localhost:1982' },
	])
}

async function populateUser() {
	await auth.api.signUpEmail({
		body: {
			email: 'teste@teste.com',
			password: 'teste123',
			name: 'Teste',
		}
	})
}

export default async function seed() {
	await populateUser();
	await populateCarAuctions();
	await populateSettings();
}
