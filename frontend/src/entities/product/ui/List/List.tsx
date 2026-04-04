import type { Ad } from "../../../../shared/types";
import AdCard from "../Card/Card";
import classes from "./List.module.css";

type Props = {
	ads: Ad[];
	viewMode: string;
};

export default function AdsList({ ads, viewMode }: Props) {
	return (
		<>
			{ads.length === 0 ? (
				<div className={classes.noElements}>У вас нет выставленных товаров</div>
			) : (
				<div className={viewMode === "List" ? classes.list : classes.kanban}>
					{ads.map(ad => (
						<AdCard key={ad.id} ad={ad} viewMode={viewMode} />
					))}
				</div>
			)}
		</>
	);
}
