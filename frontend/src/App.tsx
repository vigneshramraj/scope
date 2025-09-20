import './App.css';
import { FrappeProvider } from 'frappe-react-sdk';
import LandingPage from './pages/LandingPage';

function App() {
	return (
		<div className="App">
			<FrappeProvider
				siteName={import.meta.env.VITE_SITE_NAME}
				socketPort={import.meta.env.VITE_SOCKET_PORT}
			>
				<LandingPage />
			</FrappeProvider>
		</div>
	)
}
export default App;