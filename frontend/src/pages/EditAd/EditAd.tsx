// EditAd.tsx (страница редактирования)
import { BulbOutlined } from "@ant-design/icons";
import { Button, Divider, Input, Select } from "antd";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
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
	description: string;
	price: number;
	category: Category;
	params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;
};

const { TextArea } = Input;

export default function EditAd() {
	const location = useLocation();
	const id = useParams();
	const [ad, setAd] = useState<Ad | null>(null);
	const [allCategories, setAllCategories] = useState<Category[] | null>(null);

	const [form, setForm] = useState<FormType | null>(null);

	useEffect(() => {
		const fetchData = async () => {
			try {
				let adData: Ad;
				let categoriesData;

				const categoriesResponse = await api.get("/categories");
				categoriesData = categoriesResponse.data.categories;

				if (location.state?.ad) {
					adData = location.state.ad;
				} else {
					const adResponse = await api.get(`/items/${id}`);
					adData = adResponse.data;
				}

				setAd(adData);
				setForm({
					title: adData.title,
					price: adData.price,
					description: adData.description,
					category: adData.category,
					params: adData.params,
				});
				setAllCategories(categoriesData);
			} catch (error) {
				console.error("Ошибка получения продукта с бэкенда:", error);
			}
		};

		fetchData();
	}, [location.state, id]);

	if (!ad || !allCategories) return <div>Loading...</div>;

	return (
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
				<Button type="primary">Сохранить</Button>
				<Button color="default" variant="filled">
					Отменить
				</Button>
			</div>
		</div>
	);
}
