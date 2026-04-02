import type { Ad } from "../../../../shared/types";
import AdCard from "../Card/Card";
import classes from "./List.module.css";

type Props = {
	ads: Ad[];
};

export default function AdsList({ ads }: Props) {
	return (
		<div className={classes.list}>
			{ads.map(ad => (
				<AdCard key={ad.id} ad={ad} />
			))}
		</div>
	);
}
