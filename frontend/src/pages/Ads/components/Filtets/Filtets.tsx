import { Alert, Button, Checkbox, Collapse, Divider, Switch, type CollapseProps } from "antd";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategories } from "../../../../entities/categories/model/asyncThunks";
import type { AppDispatch, RootState } from "../../../../shared/lib/store";
import type { FiltersType } from "../../Ads";
import classes from "./Filtets.module.css";

type Props = {
	filters: FiltersType;
	setFilters: Dispatch<SetStateAction<FiltersType>>;
	isNeedRevision: boolean;
	setIsNeedRevision: Dispatch<SetStateAction<boolean>>;
	setCurrPage: Dispatch<SetStateAction<number>>;
};

export default function Filtets({
	filters,
	setFilters,
	isNeedRevision,
	setIsNeedRevision,
	setCurrPage,
}: Props) {
	const { categories, errorCategories } = useSelector((state: RootState) => state.categories);
	const dispatch = useDispatch<AppDispatch>();

	useEffect(() => {
		dispatch(getAllCategories());
	}, []);

	const items: CollapseProps["items"] = [
		{
			key: "1",
			label: "Категории",
			children: (
				<div className={classes.checkboxes}>
					{categories?.map(category => (
						<Checkbox
							key={category.id}
							checked={filters.categories?.includes(category.slug)}
							onChange={e => {
								if (e.target.checked) {
									setFilters(prev => ({
										...prev,
										categories: [...prev.categories, category.slug],
									}));
								} else {
									setFilters(prev => ({
										...prev,
										categories: prev.categories.filter(
											c => c !== category.slug
										),
									}));
								}
								setCurrPage(1);
								console.log(filters);
							}}
						>
							{category.name}
						</Checkbox>
					))}
				</div>
			),
		},
	];

	return (
		<div className={classes.container}>
			<div className={classes.filters}>
				<div className={classes.header}>Фильтры</div>
				<Collapse items={items} ghost defaultActiveKey={["1"]} />
				{errorCategories && <Alert title={errorCategories} type="error" showIcon />}
				<Divider />
				<div className={classes.needProcessing}>
					<div className={classes.needProcessingText}>Только требующие доработок</div>
					<Switch
						value={isNeedRevision}
						onChange={value => {
							setIsNeedRevision(value);
							setCurrPage(1);
						}}
					/>
				</div>
			</div>

			<Button
				size="large"
				onClick={() => {
					setFilters({ categories: [] });
					setIsNeedRevision(false);
					setCurrPage(1);
				}}
			>
				<div className={classes.button}>Сбросить фильтры</div>
			</Button>
		</div>
	);
}
