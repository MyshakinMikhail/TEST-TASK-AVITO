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
					sortDirection: "ASC", // нигде не меняем по тз
				},
			});
			console.log("response ", response.data.ads);

			setAds(response.data.ads.items);
			setTotal(response.data.ads.total);
		};
		fetchAds();
	}, [searchContent, sortMode, filters, currPage, isNeedRevision]);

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
						{ value: "List", icon: <BarsOutlined /> },
						{ value: "Kanban", icon: <AppstoreOutlined /> },
					]}
				/>

				<div className={classes.filters}>
					<Select
						value={sortMode}
						onChange={value => setSortMode(value)}
						options={[
							{
								value: "createdAt",
								label: "По новизне (сначала новые)",
							},
							{
								value: "title",
								label: "По названию (Я-А)",
							},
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
				<AdsList ads={ads} viewMode={viewMode} />
			</div>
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
	);
}
