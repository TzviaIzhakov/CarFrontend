import { AppHeader } from './cmps/AppHeader';
// import { CarsChart } from './cmps/CarsChart';
import { UserMsg } from './cmps/UserMsg';
import routes from './routes';
import './styles/main.scss';
import { Route, Routes } from 'react-router-dom';

const App = () => {
	return (
		<>
			<UserMsg />
			<AppHeader />
			{/* <CarsChart /> */}
			<main className='app-main-container layout-container'>
				<Routes>
					{routes.map((route) => (
						<Route key={route.path} element={route.component} path={route.path} />
					))}
				</Routes>
			</main>
		</>
	);
};

export default App;
