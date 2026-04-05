import { EditOutlined } from "@ant-design/icons";
import { Alert, Button, Divider, Image, Spin } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getItemById } from "../../entities/ads/model/asyncThunks";
import { PARAM_LABELS } from "../../shared/const";
import type { AppDispatch, RootState } from "../../shared/lib/store";
import { formatDate } from "../../shared/lib/utils";
import classes from "./ViewAd.module.css";

export default function ViewAd() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { item, filledParams, emptyParams, loading, error } = useSelector(
		(state: RootState) => state.currAd
	);
	const dispatch = useDispatch<AppDispatch>();

	useEffect(() => {
		dispatch(getItemById(Number(id)));
	}, []);

	if (loading) {
		return <Spin className={classes.spin} spinning={loading} />;
	}
	if (error) {
		return <Alert title={error} type="error" showIcon />;
	}

	return (
		<div className={classes.container}>
			<div className={classes.header}>
				<div className={classes.topHeader}>
					<div>{item?.title}</div>
					<div>{item?.price} ₽</div>
				</div>
				<div className={classes.bottomHeader}>
					<div className={classes.headerButtons}>
						<Button className={classes.button} onClick={() => navigate(`/ads`)}>
							Вернуться на главную
						</Button>
						<Button
							type="primary"
							icon={<EditOutlined />}
							iconPlacement="end"
							className={classes.button}
							onClick={() => navigate(`/ads/${id}/edit`, { state: { item } })}
						>
							Редактировать
						</Button>
					</div>
					<div className={classes.dates}>
						<div>Опубликовано: {formatDate(item?.createdAt)}</div>
						<div>Отредактировано: {formatDate(item?.updatedAt)}</div>
					</div>
				</div>
			</div>

			<Divider />
			<div className={classes.mainContent}>
				<Image alt="example" src="/emptyPicture.png" className={classes.image} />

				<div className={classes.adContend}>
					{emptyParams.length !== 0 && (
						<Alert
							title={<div style={{ fontWeight: "500" }}>Требуются доработки</div>}
							description={
								<div>
									<div>У объявления не заполнены поля:</div>
									<div>
										{emptyParams.map(field => (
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
						{filledParams.length === 0 ? (
							<div>У данного товара нет заполненных характеристик</div>
						) : (
							<>
								<div className={classes.characteristicsName}>
									{filledParams.map(field => (
										<div key={field}>{PARAM_LABELS[field]}</div>
									))}
								</div>
								<div>
									{filledParams.map(field => (
										<div key={field}>
											{" "}
											{item?.params[field as keyof typeof item.params]}
										</div>
									))}
								</div>
							</>
						)}
					</div>
				</div>
			</div>
			<div className={classes.description}>
				<div style={{ fontWeight: "500" }}>Описание</div>
				{item?.description ? (
					<div style={{ fontSize: "16px", lineHeight: 1.3 }}>{item.description}</div>
				) : (
					<div style={{ fontSize: "16px" }}>У данного товара нет описания</div>
				)}
			</div>
		</div>
	);
}
