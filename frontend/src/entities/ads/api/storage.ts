import type { Ad } from "../../../shared/types";

const STORAGE_KEY = "last_update_ad";

export const storage = {
	getLastUpdate: (key: string = STORAGE_KEY) => {
		try {
			const item = localStorage.getItem(key);
			return item ? JSON.parse(item) : null;
		} catch (error) {
			console.error("Ошибка парсинга данных из localStorage:", error);
			return null;
		}
	},
	setLastUpdate: (item: Ad | null, key: string = STORAGE_KEY) => {
		try {
			localStorage.setItem(key, JSON.stringify(item));
		} catch (error) {
			console.error("Ошибка обновления данных в localStorage:", error);
			return null;
		}
	},
	removeLastUpdate: (key: string = STORAGE_KEY) => {
		try {
			localStorage.removeItem(key);
		} catch (error) {
			console.error("Ошибка удаления данных из localStorage:", error);
			return null;
		}
	},
};
