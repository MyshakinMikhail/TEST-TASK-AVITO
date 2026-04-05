export const getDeclension = (count: number): string => {
	const lastDigit = count % 10;
	const lastTwoDigits = count % 100;

	if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
		return "объявлений";
	}

	if (lastDigit === 1) {
		return "объявление";
	}

	if (lastDigit >= 2 && lastDigit <= 4) {
		return "объявления";
	}

	return "объявлений";
};
