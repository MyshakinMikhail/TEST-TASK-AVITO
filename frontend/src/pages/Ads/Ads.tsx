import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";
import { Input, Pagination, Segmented, Select } from "antd";
import { useEffect, useState } from "react";
import { AdsList } from "../../entities/product/ui";
import api from "../../shared/api/axios";
import { getDeclension } from "../../shared/lib";
import type { Ad, CategorySlugs } from "../../shared/types";
import classes from "./Ads.module.css";
import { Filtets } from "./components";

// !!! Убрать от сюда этот тип
export type FiltersType = {
	categories: CategorySlugs[];
};

const { Search } = Input;

export default function Ads() {
	const [ads, setAds] = useState<Ad[]>([]);
	const [searchContent, setSearchContent] = useState<string>("");
	const [viewMode, setViewMode] = useState<string>("List");
	const [sortMode, setSortMode] = useState<string>("title");
	const [filters, setFilters] = useState<FiltersType>({ categories: [] });
	const [total, setTotal] = useState<number>(20);
	const limit = 10;
	const [sortDirection, setSortDirection] = useState<string>("ASC");
	const [currPage, setCurrPage] = useState<number>(1);
	const [isNeedRevision, setIsNeedRevision] = useState<boolean>(false);

	useEffect(() => {
		const fetchAds = async () => {
			const response = await api.get("/items", {
				params: {
					q: searchContent,
					limit: limit,
					skip: (currPage - 1) * limit,
					categories: filters.categories.join(","),
					needsRevision: isNeedRevision,
					sortColumn: sortMode,
					sortDirection: sortDirection, // нигде не меняем по тз
				},
			});
			console.log("response ", response.data.ads);

			setAds(response.data.ads.items);
			setTotal(response.data.ads.total);
		};
		fetchAds();
	}, [searchContent, sortMode, filters, currPage, isNeedRevision, sortDirection]);

	return (
		<div className={classes.container}>
			<div>
				<div className={classes.textHeader}>Мои объявления</div>
				<div className={classes.text}>
					{ads.length} {getDeclension(ads.length)}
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
					<AdsList ads={ads} viewMode={viewMode} />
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
