import type { RouteObject } from "react-router-dom";
import { Ads, EditAd, ViewAd } from "../../pages";

export const appRoutes: RouteObject[] = [
	{
		path: "/ads",
		element: <Ads />,
	},
	{
		path: "/ads/:id",
		element: <ViewAd />,
	},
	{
		path: "/ads/:id/edit",
		element: <EditAd />,
	},
	{
		path: "*",
		element: <Ads />,
	},
];
