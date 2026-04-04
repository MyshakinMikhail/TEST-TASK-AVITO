// EditAd.tsx (страница редактирования)
import { BulbOutlined } from "@ant-design/icons";
import { Button, Divider, Input, notification, Select } from "antd";
import type { NotificationPlacement } from "antd/es/notification/interface";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { fetchAllCategories } from "../../entities/categories/api";
import { api } from "../../shared/api";
import type {
	Ad,
	AutoItemParams,
	Category,
	ElectronicsItemParams,
	RealEstateItemParams,
} from "../../shared/types";
import classes from "./EditAd.module.css";
import { RenderParams } from "./components";

export type FormType = {
	title: string;
	description: string | undefined;
	price: number;
	category: Category;
	params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;
};

const { TextArea } = Input;

export default function EditAd() {
	const location = useLocation();
	const { id } = useParams();
	const navigate = useNavigate();
	const [ad, setAd] = useState<Ad | null>(null);
	const [allCategories, setAllCategories] = useState<Category[] | null>(null);
	const [form, setForm] = useState<FormType | null>(null);
	const [error, setError] = useState<string | null>(null);

	const [notifApi, contextHolder] = notification.useNotification();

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
		const fetchData = async () => {
			try {
				let adData: Ad;

				const categories = await fetchAllCategories();

				if (location.state?.ad) {
					adData = location.state.ad;
				} else {
					const adResponse = await api.get(`/items/${id}`);
					adData = adResponse.data.ad;
				}

				setAd(adData);
				setForm({
					title: adData.title,
					price: adData.price,
					description: adData.description,
					category: adData.category,
					params: adData.params,
				});
				setAllCategories(categories);
			} catch (error) {
				console.error("Ошибка получения продукта с бэкенда:", error);
			}
		};

		fetchData();
	}, [location.state, id]);

	const handleUpdateAd = async () => {
		const response = await api.put(`/items/${id}`, {
			categoryId: form?.category.id,
			title: form?.title,
			description: form?.description,
			price: form?.price,
			params: form?.params,
		});

		if (response.status === 200) {
			openNotification("top");
			setTimeout(() => {
				navigate(`/ads/${id}`);
			}, 7000);
		} else {
			setError(response.data.message);
		}
	};

	if (error) {
		return <div>{error}</div>;
	}
	if (!ad || !allCategories) return <div>Loading...</div>;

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
							const selectedCategory = allCategories.find(c => c.slug === slug);

							setForm(prev =>
								prev && selectedCategory
									? { ...prev, category: selectedCategory }
									: prev
							);
						}}
						options={[
							...allCategories.map(category => {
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
