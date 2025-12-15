import { CarIndex } from './pages/CarIndex.tsx';
import { CarEdit } from './cmps/CarEdit.tsx';
import { CarDetails } from './cmps/CarDetails.tsx';
import { CarStatistics } from './cmps/CarStatistics.tsx';

const routes = [
	{
		path: '/',
		component: <CarIndex />,
		label: 'Meet our Cars',
		shouldRender: true,
	},
	{
		path: 'car/:id',
		component: <CarDetails />,
		shouldRender: false,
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
	{
		path: 'car/top-speed',
		component: <CarStatistics />,
		label: 'Car Statistics',
		shouldRender: true,
	},
];

export default routes;
