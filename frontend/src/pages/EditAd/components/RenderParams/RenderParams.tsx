import { Input, Select } from "antd";
import type { Dispatch, SetStateAction } from "react";
import type {
	AutoItemParams,
	ElectronicsItemParams,
	RealEstateItemParams,
} from "../../../../shared/types";
import type { FormType } from "../../EditAd";
import classes from "./RenderParams.module.css";

type Props = {
	form: FormType | null;
	setForm: Dispatch<SetStateAction<FormType | null>>;
};

const RenderParams = ({ form, setForm }: Props) => {
	console.log("form ", form);
	if (!form) return null;

	switch (form.category.slug) {
		case "auto":
			const auto = form.params as AutoItemParams;
			return (
				<div className={classes.params}>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Бренд</div>
						<Input
							placeholder="Введите бренд"
							status={auto.brand ? undefined : "warning"}
							value={auto.brand || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: { ...auto, brand: e.target.value },
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Модель</div>
						<Input
							placeholder="Введите модель"
							status={auto.model ? undefined : "warning"}
							value={auto.model || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: { ...auto, model: e.target.value },
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Год производства</div>
						<Input
							type="number"
							status={auto.yearOfManufacture ? undefined : "warning"}
							placeholder="Введите год производства"
							value={auto.yearOfManufacture || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: {
												...auto,
												yearOfManufacture: Number(e.target.value),
											},
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Коробка передач</div>
						<Select
							value={auto.transmission || undefined}
							status={auto.transmission ? undefined : "warning"}
							placeholder="Выберите коробку передач"
							onChange={value =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: { ...auto, transmission: value },
										}
								)
							}
							options={[
								{ value: "automatic", label: "Автоматическая" },
								{ value: "manual", label: "Механическая" },
							]}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Пробег</div>
						<Input
							type="number"
							status={auto.mileage ? undefined : "warning"}
							placeholder="Введите пробег"
							value={auto.mileage || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: {
												...auto,
												mileage: Number(e.target.value),
											},
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Мощность двигателя</div>
						<Input
							type="number"
							status={auto.enginePower ? undefined : "warning"}
							placeholder="Введите мощность двигателя"
							value={auto.enginePower || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: {
												...auto,
												enginePower: Number(e.target.value),
											},
										}
								)
							}
						/>
					</div>
				</div>
			);
		case "real_estate":
			const estate = form.params as RealEstateItemParams;
			return (
				<div className={classes.params}>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Тип</div>
						<Select
							value={estate.type || undefined}
							status={estate.type ? undefined : "warning"}
							placeholder="Выберите тип"
							onChange={value =>
								setForm(
									prev => prev && { ...prev, params: { ...estate, type: value } }
								)
							}
							options={[
								{ value: "flat", label: "Квартира" },
								{ value: "house", label: "Дом" },
								{ value: "room", label: "Комната" },
							]}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Адрес</div>
						<Input
							placeholder="Введите адрес"
							status={estate.address ? undefined : "warning"}
							value={estate.address || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: { ...estate, address: e.target.value },
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Площадь</div>
						<Input
							type="number"
							status={estate.area ? undefined : "warning"}
							placeholder="Введите площадь"
							value={estate.area || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: { ...estate, area: Number(e.target.value) },
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Этаж</div>
						<Input
							type="number"
							status={estate.floor ? undefined : "warning"}
							placeholder="Введите этаж"
							value={estate.floor || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: {
												...estate,
												floor: Number(e.target.value),
											},
										}
								)
							}
						/>
					</div>
				</div>
			);
		case "electronics":
			const el = form.params as ElectronicsItemParams;
			return (
				<div className={classes.params}>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Тип</div>
						<Select
							value={el.type || undefined}
							status={el.type ? undefined : "warning"}
							placeholder="Выберите тип"
							onChange={value =>
								setForm(prev => prev && { ...prev, params: { ...el, type: value } })
							}
							options={[
								{ value: "phone", label: "Телефон" },
								{ value: "laptop", label: "Ноутбук" },
								{ value: "misc", label: "Прочее" },
							]}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Бренд</div>
						<Input
							placeholder="Введите бренд"
							status={el.brand ? undefined : "warning"}
							value={el.brand || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: { ...el, brand: e.target.value },
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Модель</div>
						<Input
							placeholder="Введите модель"
							status={el.model ? undefined : "warning"}
							value={el.model || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: { ...el, model: e.target.value },
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Цвет</div>
						<Input
							placeholder="Введите цвет"
							status={el.color ? undefined : "warning"}
							value={el.color || ""}
							onChange={e =>
								setForm(
									prev =>
										prev && {
											...prev,
											params: { ...el, color: e.target.value },
										}
								)
							}
						/>
					</div>
					<div className={classes.paramItem}>
						<div className={classes.paramsTitle}>Состояние</div>
						<Select
							value={el.condition || undefined}
							status={el.condition ? undefined : "warning"}
							placeholder="Выберите состояние товара"
							onChange={value =>
								setForm(
									prev => prev && { ...prev, params: { ...el, condition: value } }
								)
							}
							options={[
								{ value: "new", label: "Новое" },
								{ value: "used", label: "Б/У" },
							]}
						/>
					</div>
				</div>
			);
	}
};

export default RenderParams;
