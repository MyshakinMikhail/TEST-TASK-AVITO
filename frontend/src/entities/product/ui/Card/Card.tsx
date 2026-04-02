import { Card, Image } from "antd";
import type { Ad } from "../../../../shared/types";
import classes from "./Card.module.css";

type Props = {
	ad: Ad;
};

export default function AdCard({ ad }: Props) {
	return (
		<Card
			className={classes.card}
			cover={
				<div className={classes.image}>
					<Image draggable={false} alt="example" src="/emptyPicture.png" />
					<div className={classes.categoryName}>{ad.category.name}</div>
				</div>
			}
		>
			<div className={classes.meta}>
				<div>{ad.title}</div>
				<div>{ad.price}</div>
				<div className={classes.needProcessing}>
					<div className={classes.dot}></div>
					<div>Требует доработок</div>
				</div>
			</div>
		</Card>
	);
}
