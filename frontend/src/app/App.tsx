import { useRoutes } from "react-router-dom";
import { AppProvider } from "./providers/AppProvider";
import { appRoutes } from "./routes/appRoutes";

function AppRoutes() {
	return useRoutes(appRoutes);
}

function App() {
	return (
		<AppProvider>
			<AppRoutes />
		</AppProvider>
	);
}

export default App;
