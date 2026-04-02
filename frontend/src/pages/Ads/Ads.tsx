import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";
import { Input, Pagination, Segmented, Select } from "antd";
import { useEffect, useState } from "react";
import { AdsList } from "../../entities/product/ui";
import { getDeclension } from "../../shared/lib";
import { mockAds } from "../../shared/mocks";
import type { Ad, CategorySlugs } from "../../shared/types";
import classes from "./Ads.module.css";
import { Filtets } from "./components";

// !!! Убрать от сюда этот тип
export type FiltersType = {
	categories: CategorySlugs[];
};

const { Search } = Input;

export default function Ads() {
	const [ads, setAds] = useState<Ad[]>(mockAds);
	const [searchContent, setSearchContent] = useState<string>("");
	const [viewMode, setViewMode] = useState<string>("List");
	const [sortMode, setSortMode] = useState<string>("newest");
	const [filters, setFilters] = useState<FiltersType>({ categories: [] });
	const pageLimit = 10;
	const [currPage, setCurrPage] = useState<number>(1);

	useEffect(() => {
		const start = (currPage - 1) * pageLimit;
		const end = currPage * pageLimit;
		setAds(mockAds.slice(start, end));
	}, [currPage, pageLimit]);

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
								value: "newest",
								label: "По новизне (сначала новые)",
							},
							{
								value: "name-asc",
								label: "По названию (Я-А)",
							},
						]}
					/>
				</div>
			</div>
			<div className={classes.content}>
				<Filtets filters={filters} setFilters={setFilters} />
				<AdsList ads={ads} />
			</div>
			<div className={classes.pagination}>
				<Pagination
					current={currPage}
					align="center"
					size="large"
					total={60}
					showSizeChanger={false}
					onChange={value => setCurrPage(value)}
				/>
			</div>
		</div>
	);
}
