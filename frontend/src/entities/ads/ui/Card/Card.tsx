import { Card, Image } from "antd";
import { useNavigate } from "react-router-dom";
import type { Ad } from "../../../../shared/types";
import classes from "./Card.module.css";

type Props = {
	ad: Ad;
	viewMode: string;
};

export default function AdCard({ ad, viewMode }: Props) {
	const navigate = useNavigate();
	return (
		<Card
			className={viewMode === "List" ? classes.listCard : classes.kanbanCard}
			cover={
				<div className={classes.image}>
					<Image
						draggable={false}
						alt="example"
						src="/emptyPicture.png"
						preview={false}
					/>
					{viewMode === "List" && (
						<div className={classes.categoryNameList}>{ad.category.name}</div>
					)}
				</div>
			}
			onClick={() => navigate(`/ads/${ad.id}`)}
		>
			<div className={classes.meta}>
				{viewMode === "Kanban" && (
					<div className={classes.categoryNameKanban}>{ad.category.name}</div>
				)}
				<div>{ad.title}</div>
				<div>{ad.price} ₽</div>
				{ad.needsRevision && (
					<div className={classes.needProcessing}>
						<div className={classes.dot}></div>
						<div>Требует доработок</div>
					</div>
				)}
			</div>
		</Card>
	);
}
