import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Ads, EditAd, ViewAd } from "../pages";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/ads" element={<Ads />} />
				<Route path="/ads/:id" element={<ViewAd />} />
				<Route path="/ads/:id/edit" element={<EditAd />} />
				<Route path="/" element={<Ads />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
