import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";
import { Alert, Input, Pagination, Segmented, Select, Spin } from "antd";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllItems } from "../../entities/ads/model/asyncThunks";
import { AdsList } from "../../entities/ads/ui";
import { getDeclension } from "../../shared/lib";
import type { AppDispatch, RootState } from "../../shared/lib/store";
import type { CategorySlugs } from "../../shared/types";
import classes from "./Ads.module.css";
import { Filtets } from "./components";

// !!! Убрать от сюда этот тип
export type FiltersType = {
	categories: CategorySlugs[];
};

const { Search } = Input;

export default function Ads() {
	const [searchContent, setSearchContent] = useState<string>("");
	const [viewMode, setViewMode] = useState<string>("List");
	const [sortMode, setSortMode] = useState<string>("title");
	const [filters, setFilters] = useState<FiltersType>({ categories: [] });
	const limit = 10;
	const [sortDirection, setSortDirection] = useState<string>("ASC");
	const [currPage, setCurrPage] = useState<number>(1);
	const [isNeedRevision, setIsNeedRevision] = useState<boolean>(false);

	const { items, total, loading, error } = useSelector((state: RootState) => state.ads);
	const dispatch = useDispatch<AppDispatch>();

	useEffect(() => {
		dispatch(
			getAllItems({
				q: searchContent,
				limit: limit,
				skip: (currPage - 1) * limit,
				categories: filters.categories.join(","),
				needsRevision: isNeedRevision,
				sortColumn: sortMode,
				sortDirection: sortDirection,
			})
		);
	}, [searchContent, sortMode, filters, currPage, isNeedRevision, sortDirection, dispatch]);

	return (
		<div className={classes.container}>
			<div>
				<div className={classes.textHeader}>Мои объявления</div>
				<div className={classes.text}>
					{items.length} {getDeclension(items.length)}
				</div>
			</div>
			<div className={classes.search}>
				<Search
					value={searchContent}
					onChange={e => setSearchContent(e.target.value)}
					placeholder="Найти объявление..."
					variant="filled"
					size="large"
				/>

				<Segmented
					value={viewMode}
					onChange={value => setViewMode(value)}
					options={[
						{ value: "List", icon: <AppstoreOutlined /> },
						{ value: "Kanban", icon: <BarsOutlined /> },
					]}
				/>

				<div className={classes.filters}>
					<Select
						value={`${sortMode}_${sortDirection}`}
						onChange={value => {
							const [newSortMode, newSortDirection] = value.split("_");
							setSortMode(newSortMode);
							setSortDirection(newSortDirection);
						}} // !!!тут когда выбран узкий, умещается не все
						options={[
							{ value: "createdAt_DESC", label: "По новизне (сначала новые)" },
							{ value: "createdAt_ASC", label: "По новизне (сначала старые)" },
							{ value: "title_ASC", label: "По названию (А-Я)" },
							{ value: "title_DESC", label: "По названию (Я-А)" },
							{ value: "price_ASC", label: "По цене (сначала дешевые)" },
							{ value: "price_DESC", label: "По цене (сначала дорогие)" },
						]}
						className={classes.filtetsSelect}
					/>
				</div>
			</div>
			<div className={classes.content}>
				<Filtets
					filters={filters}
					setFilters={setFilters}
					isNeedRevision={isNeedRevision}
					setIsNeedRevision={setIsNeedRevision}
					setCurrPage={setCurrPage}
				/>
				<div className={classes.items}>
					{error && <Alert title={error} type="error" showIcon />}
					<Spin spinning={loading} style={{ marginTop: "20px" }}>
						<AdsList ads={items} viewMode={viewMode} />
					</Spin>
					<div className={classes.pagination}>
						<Pagination
							current={currPage}
							align="center"
							size="large"
							total={total}
							defaultPageSize={limit}
							showSizeChanger={false}
							onChange={value => setCurrPage(value)}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
