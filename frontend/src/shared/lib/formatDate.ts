export const formatDate = (isoDate: string): string => {
	const date = new Date(isoDate);

	return new Intl.DateTimeFormat("ru-RU", {
		day: "numeric",
		month: "long",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
	}).format(date);
};
