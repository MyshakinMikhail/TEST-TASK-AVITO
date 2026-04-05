import type { Ad } from "../../../../shared/types";
import AdCard from "../Card/Card";
import classes from "./List.module.css";

type Props = {
	ads: Ad[];
	viewMode: string;
};

export default function AdsList({ ads, viewMode }: Props) {
	return (
		<div className={viewMode === "List" ? classes.list : classes.kanban}>
			{ads.map(ad => (
				<AdCard key={ad.id} ad={ad} viewMode={viewMode} />
			))}
		</div>
	);
}
