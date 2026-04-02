import { Button, Checkbox, Collapse, Divider, Switch, type CollapseProps } from "antd";
import type { Dispatch, SetStateAction } from "react";
import type { FiltersType } from "../../Ads";
import classes from "./Filtets.module.css";

type Props = {
	filters: FiltersType;
	setFilters: Dispatch<SetStateAction<FiltersType>>;
};

export default function Filtets({ filters, setFilters }: Props) {
	const items: CollapseProps["items"] = [
		{
			key: "1",
			label: "Категории",
			children: (
				<div className={classes.checkboxes}>
					<Checkbox
						checked={filters.categories?.includes("auto")}
						onChange={e => {
							if (e.target.checked) {
								setFilters(prev => ({
									...prev,
									categories: [...prev.categories, "auto"],
								}));
							} else {
								setFilters(prev => ({
									...prev,
									categories: prev.categories.filter(c => c !== "auto"),
								}));
							}
						}}
					>
						Авто
					</Checkbox>
					<Checkbox
						checked={filters.categories?.includes("electronics")}
						onChange={e => {
							if (e.target.checked) {
								setFilters(prev => ({
									...prev,
									categories: [...prev.categories, "electronics"],
								}));
							} else {
								setFilters(prev => ({
									...prev,
									categories: prev.categories.filter(c => c !== "electronics"),
								}));
							}
						}}
					>
						Электроника
					</Checkbox>
					<Checkbox
						checked={filters.categories?.includes("real_estate")}
						onChange={e => {
							if (e.target.checked) {
								setFilters(prev => ({
									...prev,
									categories: [...prev.categories, "real_estate"],
								}));
							} else {
								setFilters(prev => ({
									...prev,
									categories: prev.categories.filter(c => c !== "real_estate"),
								}));
							}
						}}
					>
						Недвижимость
					</Checkbox>
				</div>
			),
		},
	];

	return (
		<div className={classes.container}>
			<div className={classes.filters}>
				<div className={classes.header}>Фильтры</div>
				<Collapse items={items} ghost defaultActiveKey={["1"]} />
				<Divider />
				<div className={classes.needProcessing}>
					<div className={classes.needProcessingText}>Только требующие доработок</div>
					<Switch />
				</div>
			</div>

			<Button size="large">
				<div className={classes.button}>Сбросить фильтры</div>
			</Button>
		</div>
	);
}
