import { HomePage } from './pages/HomePage.tsx';
import { CarIndex } from './pages/CarIndex.tsx';
import { CarEdit } from './cmps/CarEdit.tsx';

const routes = [
	{
		path: '/home',
		component: <HomePage />,
		label: 'Home 🏠',
		shouldRender: true,
	},
	{
		path: '/',
		component: <CarIndex />,
		label: 'Meet our Cars',
		shouldRender: true,
	},
	{
		path: 'car/add',
		component: <CarEdit />,
		label: 'Add car',
		shouldRender: false,
	},
	{
		path: 'car/add/:id',
		component: <CarEdit />,
		label: 'Edit car',
		shouldRender: false,
	},
];

export default routes;
