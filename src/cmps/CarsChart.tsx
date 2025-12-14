import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { carService } from '../services/car.service';
import type { Car, CarChartPoint } from '../../types/Car';

export function CarsChart() {
	const [data, setData] = useState<CarChartPoint[]>([{ carName: '', price: 0 }]);

	useEffect(() => {
		const fetchData = async () => {
			const cars: Car[] = await carService.query();

			const chartData: CarChartPoint[] = cars.map((car) => ({
				carName: car.carName,
				price: Number(car.price ?? 0),
			}));

			setData(chartData);
		};

		fetchData();
	}, []);

	return (
		<LineChart
			style={{
				width: '100%',
				maxWidth: '700px',
				height: '100%',
				maxHeight: '70vh',
				aspectRatio: 1.618,
			}}
			data={data}
			margin={{
				top: 5,
				right: 0,
				left: 0,
				bottom: 5,
			}}
		>
			<CartesianGrid strokeDasharray='3 3' />
			<XAxis dataKey='carName' />
			<YAxis width={40} />
			<Tooltip />
			<Legend />
			<Line type='monotone' dataKey='price' stroke='#2563eb' activeDot={{ r: 7 }} name='Price' />
		</LineChart>
	);
}
