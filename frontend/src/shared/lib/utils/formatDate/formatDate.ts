export const formatDate = (isoDate: string | undefined): string => {
	if (!isoDate) return "Дата не сохранена";

	const date = new Date(isoDate);

	if (isNaN(date.getTime())) {
		return "Дата некорректна";
	}

	return new Intl.DateTimeFormat("ru-RU", {
		day: "numeric",
		month: "long",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
	}).format(date);
};
