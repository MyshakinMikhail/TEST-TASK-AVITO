// EditAd.tsx (страница редактирования)
import { BulbOutlined } from "@ant-design/icons";
import { Alert, Button, Divider, Input, notification, Select, Spin } from "antd";
import type { NotificationPlacement } from "antd/es/notification/interface";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { AdService, storage } from "../../entities/ads/api";
import { getItemById } from "../../entities/ads/model/asyncThunks";
import { getAllCategories } from "../../entities/categories/model/asyncThunks";
import type { AppDispatch, RootState } from "../../shared/lib/store";
import type {
	AutoItemParams,
	Category,
	ElectronicsItemParams,
	RealEstateItemParams,
} from "../../shared/types";
import classes from "./EditAd.module.css";
import { RenderParams } from "./components";

export type FormType = {
	title?: string;
	description?: string;
	price?: number;
	category?: Category;
	params?: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;
};

const { TextArea } = Input;

export default function EditAd() {
	const location = useLocation();
	const { id } = useParams();
	const navigate = useNavigate();
	const [form, setForm] = useState<FormType | null>(null);

	const { item, loading, error } = useSelector((state: RootState) => state.currAd);
	const { categories, loadingCategories, errorCategories } = useSelector(
		(state: RootState) => state.categories
	);
	const dispatch = useDispatch<AppDispatch>();

	const [notifApi, contextHolder] = notification.useNotification();

	// !!! форму в фичи
	const openNotification = (placement: NotificationPlacement) => {
		notifApi.success({
			title: `Уведомление о статусе объявления`,
			description: (
				<>
					<div>Объявление с заголовком "{form?.title}" было успешно отредактировано</div>
					<div>Скоро вы будете перенаправлены на страницу с объявлением</div>
				</>
			),
			placement,
			duration: 7,
		});
	};

	useEffect(() => {
		dispatch(getAllCategories());
		if (!location.state?.item) {
			dispatch(getItemById(Number(id)));
		}
	}, [id, location.state, dispatch]);

	useEffect(() => {
		const setFormFunc = () => {
			if (location.state?.item) {
				const ad = location.state.item;

				setForm({
					title: ad.title,
					price: ad.price,
					description: ad.description,
					category: ad.category,
					params: ad.params,
				});
				return;
			}

			if (item) {
				setForm({
					title: item.title,
					price: item.price,
					description: item.description,
					category: item.category,
					params: item.params,
				});
			}
		};
		setFormFunc();
	}, [item, location.state]);

	const handleUpdateAd = async () => {
		if (!form) return;

		if (!form.title || !form.price || !form.category) {
			notifApi.error({
				message: "Ошибка",
				description: "Заполните обязательные поля",
			});
			return;
		}
		try {
			const response = await AdService.updateAd({
				id: item?.id,
				categoryId: form.category.id,
				title: form.title,
				description: form.description,
				price: form.price,
				params: form.params,
			});

			if (response.status === 200) {
				storage.setLastUpdate(item);
				openNotification("top");

				setTimeout(() => {
					navigate(`/ads/${id}`);
				}, 2000);
			}
		} catch (error) {
			notifApi.error({
				message: "Ошибка",
				description: `Не удалось обновить объявление: ${error}`,
			});
		}
	};

	if (error || errorCategories) {
		return <Alert title={error} type="error" showIcon />;
	}

	if (loading || loadingCategories) {
		return <Spin className={classes.spin} spinning={loading} />;
	}

	return (
		<>
			{contextHolder}
			<div className={classes.container}>
				<div className={classes.header}>Редактирование объявления</div>
				<div className={classes.adItem}>
					<div className={classes.title}>Категория</div>
					<Select
						className={classes.input}
						status={form?.category?.slug ? undefined : "warning"}
						value={form?.category?.slug}
						onChange={slug => {
							const selectedCategory = categories.find(c => c.slug === slug);

							setForm(prev =>
								prev && selectedCategory
									? { ...prev, category: selectedCategory }
									: prev
							);
						}}
						options={[
							...categories.map(category => {
								return { value: category.slug, label: category.name };
							}),
						]}
					/>
				</div>
				<Divider size="medium" />

				<div className={classes.adItem}>
					<div className={classes.title}>Название</div>
					<Input
						value={form?.title}
						status={form?.title ? undefined : "warning"}
						className={classes.input}
						onChange={e =>
							setForm(
								prev =>
									prev && {
										...prev,
										title: e.target.value,
									}
							)
						}
					/>
				</div>
				<Divider size="medium" />
				<div className={classes.adItem}>
					<div className={classes.title}>Цена</div>
					<div className={classes.priceContainer}>
						<Input
							value={form?.price}
							status={form?.price ? undefined : "warning"}
							className={classes.input}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											price: Number(e.target.value),
										}
								)
							}
						/>
						<Button
							className={classes.button}
							icon={<BulbOutlined />}
							iconPlacement="start"
						>
							Узнать рыночную стоимость
						</Button>
					</div>
				</div>
				<Divider size="medium" />

				<div className={classes.title}>Характеристики</div>

				<RenderParams form={form} setForm={setForm} />
				<Divider size="medium" />
				<div>
					<div className={classes.title}>Описание</div>
					<TextArea
						value={form?.description}
						status={form?.description ? undefined : "warning"}
						maxLength={1000}
						showCount
						style={{ marginBottom: "15px" }}
						onChange={e =>
							setForm(
								prev =>
									prev && {
										...prev,
										description: e.target.value,
									}
							)
						}
					/>
				</div>

				<Button className={classes.button} icon={<BulbOutlined />} iconPlacement="start">
					Придумать описание
				</Button>
				<div className={classes.footerButtons}>
					<Button type="primary" onClick={handleUpdateAd}>
						Сохранить
					</Button>
					<Button color="default" variant="filled" onClick={() => navigate(`/ads/${id}`)}>
						Отменить
					</Button>
				</div>
			</div>
		</>
	);
}
