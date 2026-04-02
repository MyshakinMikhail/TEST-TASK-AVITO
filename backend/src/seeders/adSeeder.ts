import Ad from "../models/Ad";

export const seedAds = async () => {
	await Ad.bulkCreate([
		// ===================== 🚗 AUTO =====================
		{
			categoryId: 1,
			title: "BMW X5",
			description: "Отличное состояние",
			price: 15000,
			params: {
				brand: "BMW",
				model: "X5",
				yearOfManufacture: 2015,
				transmission: "automatic",
				mileage: 120000,
				enginePower: 300,
			},
		},
		{
			categoryId: 1,
			title: "Audi A4",
			description: "Без ДТП",
			price: 12000,
			params: {
				brand: "Audi",
				model: "A4",
				yearOfManufacture: 2014,
				transmission: "manual",
				mileage: 150000,
				enginePower: 180,
			},
		},
		{
			categoryId: 1,
			title: "Mercedes C200",
			description: "Комфортный седан",
			price: 17000,
			params: {
				brand: "Mercedes",
				model: "C200",
				yearOfManufacture: 2017,
				transmission: "automatic",
				mileage: 90000,
				enginePower: 184,
			},
		},
		{
			categoryId: 1,
			title: "Toyota Corolla",
			description: "Надёжный авто",
			price: 9000,
			params: {
				brand: "Toyota",
				model: "Corolla",
				yearOfManufacture: 2012,
				transmission: "manual",
				mileage: 200000,
				enginePower: 132,
			},
		},
		{
			categoryId: 1,
			title: "Volkswagen Golf",
			description: "Экономичный",
			price: 8000,
			params: {
				brand: "Volkswagen",
				model: "Golf",
				yearOfManufacture: 2013,
				transmission: "manual",
				mileage: 180000,
				enginePower: 140,
			},
		},

		// ===================== 🏠 REAL ESTATE =====================
		{
			categoryId: 2,
			title: "Квартира в центре Тираны",
			description: "Отличный район",
			price: 85000,
			params: {
				type: "flat",
				address: "Tirana Center",
				area: 65,
				floor: 3,
			},
		},
		{
			categoryId: 2,
			title: "Дом с участком",
			description: "Тихое место",
			price: 120000,
			params: {
				type: "house",
				address: "Suburb Tirana",
				area: 120,
			},
		},
		{
			categoryId: 2,
			title: "Комната в квартире",
			description: "Для студента",
			price: 20000,
			params: {
				type: "room",
				address: "Near University",
				area: 20,
				floor: 2,
			},
		},
		{
			categoryId: 2,
			title: "Новая квартира",
			description: "Новостройка",
			price: 95000,
			params: {
				type: "flat",
				address: "New District",
				area: 70,
				floor: 5,
			},
		},
		{
			categoryId: 2,
			title: "Дом за городом",
			description: "Просторный дом",
			price: 140000,
			params: {
				type: "house",
				address: "Outside Tirana",
				area: 150,
			},
		},

		// ===================== 💻 ELECTRONICS =====================
		{
			categoryId: 3,
			title: "iPhone 13",
			description: "Почти новый",
			price: 700,
			params: {
				type: "phone",
				brand: "Apple",
				model: "iPhone 13",
				condition: "used",
				color: "black",
			},
		},
		{
			categoryId: 3,
			title: "Samsung Galaxy S21",
			description: "Отличное состояние",
			price: 500,
			params: {
				type: "phone",
				brand: "Samsung",
				model: "S21",
				condition: "used",
				color: "white",
			},
		},
		{
			categoryId: 3,
			title: "MacBook Pro",
			description: "Для работы",
			price: 1500,
			params: {
				type: "laptop",
				brand: "Apple",
				model: "MacBook Pro",
				condition: "new",
				color: "gray",
			},
		},
		{
			categoryId: 3,
			title: "Dell XPS 13",
			description: "Ультрабук",
			price: 1100,
			params: {
				type: "laptop",
				brand: "Dell",
				model: "XPS 13",
				condition: "used",
				color: "silver",
			},
		},
		{
			categoryId: 3,
			title: "Наушники Sony",
			description: "Шумоподавление",
			price: 200,
			params: {
				type: "misc",
				brand: "Sony",
				model: "WH-1000XM4",
				condition: "new",
				color: "black",
			},
		},
	]);

	console.log("✅ Ads seeded");
};
