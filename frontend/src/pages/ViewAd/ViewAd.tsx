import { EditOutlined } from "@ant-design/icons";
import { Alert, Button, Divider, Image } from "antd";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../shared/api";
import { PARAM_LABELS } from "../../shared/const";
import { formatDate } from "../../shared/lib";
import type { Ad } from "../../shared/types";
import classes from "./ViewAd.module.css";

export default function ViewAd() {
	const { id } = useParams();
	const [ad, setAd] = useState<Ad | null>(null);
	const [emptyFields, setEmptyFields] = useState<string[]>([]);
	const [filledFields, setFilledFields] = useState<string[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		const fetchProduct = async () => {
			const response = await api.get(`/items/${id}`);

			console.log(response.data.empty);

			setAd(response.data.ad);
			setEmptyFields(response.data.empty);
			setFilledFields(response.data.filled);
		};

		fetchProduct();
	}, []);

	if (!ad) {
		return <div>Loading...</div>;
	}

	return (
		<div className={classes.container}>
			<div className={classes.header}>
				<div className={classes.topHeader}>
					<div>{ad.title}</div>
					<div>{ad.price} ₽</div>
				</div>
				<div className={classes.bottomHeader}>
					<div className={classes.headerButtons}>
						<Button
							className={classes.button}
							onClick={() => navigate(`/ads`)}
						>
							Вернуться на главную
						</Button>
						<Button
							type="primary"
							icon={<EditOutlined />}
							iconPlacement="end"
							className={classes.button}
							onClick={() => navigate(`/ads/${id}/edit`, { state: { ad } })}
						>
							Редактировать
						</Button>
					</div>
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
					{emptyFields.length !== 0 && (
						<Alert
							title={<div style={{ fontWeight: "500" }}>Требуются доработки</div>}
							description={
								<div>
									<div>У объявления не заполнены поля:</div>
									<div>
										{emptyFields.map(field => (
											<div key={field} className={classes.revisionList}>
												<div className={classes.dot}></div>
												<div>{PARAM_LABELS[field]}</div>
											</div>
										))}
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
							{filledFields.map(field => (
								<div key={field}>{PARAM_LABELS[field]}</div>
							))}
						</div>
						<div>
							{filledFields.map(field => (
								<div key={field}> {ad.params[field as keyof typeof ad.params]}</div>
							))}
						</div>
					</div>
				</div>
			</div>
			<div className={classes.description}>
				<div style={{ fontWeight: "500" }}>Описание</div>
				{ad.description ? (
					<div style={{ fontSize: "16px", lineHeight: 1.3 }}>{ad.description}</div>
				) : (
					<div style={{ fontSize: "16px" }}>У данного товара нет описания</div>
				)}
			</div>
		</div>
	);
}
