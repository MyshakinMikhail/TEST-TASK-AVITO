import { EditOutlined } from "@ant-design/icons";
import { Alert, Button, Divider, Image } from "antd";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../shared/api";
import { formatDate } from "../../shared/lib";
import type { Ad } from "../../shared/types";
import classes from "./ViewAd.module.css";

export default function ViewAd() {
	const { id } = useParams();
	const [ad, setAd] = useState<Ad | null>(null);
	const [isNeedRevision, setIsNeedRevision] = useState<boolean>(false);
	const navigate = useNavigate();

	useEffect(() => {
		const fetchProduct = async () => {
			const response = await api.get(`/items/${id}`);

			setAd(response.data.ad);
			setIsNeedRevision(response.data.isAdNeedRevision);
		};

		fetchProduct();
	}, []);

	if (!ad) {
		return <div>loader</div>;
	}

	return (
		<div className={classes.container}>
			<div className={classes.header}>
				<div className={classes.topHeader}>
					<div>{ad.title}</div>
					<div>{ad.price} ₽</div>
				</div>
				<div className={classes.bottomHeader}>
					<Button
						type="primary"
						icon={<EditOutlined />}
						iconPlacement="end"
						className={classes.button}
						onClick={() => navigate(`/ads/${id}/edit`, { state: { ad } })}
					>
						Редактировать
					</Button>
					<div className={classes.dates}>
						<div>Опубликовано: {formatDate(ad?.createdAt)}</div>
						<div>Отредактировано: {formatDate(ad?.updatedAt)}</div>
					</div>
				</div>
			</div>

			<Divider />
			<div className={classes.mainContent}>
				<Image alt="example" src="/emptyPicture.png" className={classes.image} />

				<div className={classes.adContend}>
					{isNeedRevision && (
						<Alert
							title={<div style={{ fontWeight: "500" }}>Требуются доработки</div>}
							description={
								<div>
									<div>У объявления не заполнены поля:</div>
									<div className={classes.revisionList}>
										<div className={classes.dot}></div>
										<div>Тут что-то</div>
									</div>
								</div>
							}
							className={classes.alert}
							type="warning"
							showIcon
						/>
					)}
					<div style={{ fontWeight: "500" }}>Характеристики</div>
					<div className={classes.characteristics}>
						<div className={classes.characteristicsName}>
							<div>Тип</div>
							<div>Бренд</div>
							<div>Модель</div>
						</div>
						<div>
							<div>параметр</div>
							<div>параметр</div>
							<div>параметр</div>
						</div>
					</div>
				</div>
			</div>
			<div className={classes.description}>
				<div style={{ fontWeight: "500" }}>Описание</div>
				<div style={{ fontSize: "16px", lineHeight: 1.3 }}>{ad.description}</div>
			</div>
		</div>
	);
}
