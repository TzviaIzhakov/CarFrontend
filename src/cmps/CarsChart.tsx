import { useEffect, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { carService } from '../services/car.service';
import type { Car } from '../../types/Car';
import type { Payload } from 'recharts/types/component/DefaultTooltipContent';

type Point = {
	carName: string;
	topSpeed: number;
	efficiency: number;
};

type PointTooltipPayload = Omit<Payload<number, string>, 'payload'> & {
	payload: Point;
};

type TooltipProps = {
	active?: boolean;
	payload?: PointTooltipPayload[];
};

function CustomTooltip({ active, payload }: TooltipProps) {
	if (!active || !payload?.length) return null;

	const p: Point = payload[0].payload;

	return (
		<div
			style={{
				background: 'white',
				padding: 10,
				border: '1px solid #e5e7eb',
				borderRadius: 10,
			}}
		>
			<div style={{ fontWeight: 800, marginBottom: 6 }}>{p.carName}</div>
			<div>Top Speed: {p.topSpeed}</div>
			<div>Efficiency: {p.efficiency}</div>
		</div>
	);
}

export function CarsSpeedEfficiencyChart() {
	const [data, setData] = useState<Point[]>([]);

	useEffect(() => {
		const fetchData = async () => {
			const cars: Car[] = await carService.getCarStatistics({ carsNumber: 10, topSpeed: 170 });

			const chartData: Point[] = cars
				.map((c) => ({
					carName: c.carName,
					topSpeed: Number(c.topSpeed ?? 0),
					efficiency: Number(c.efficiency ?? 0),
				}))
				.sort((a, b) => b.topSpeed - a.topSpeed);

			setData(chartData);
		};

		fetchData();
	}, []);

	return (
		<ResponsiveContainer width='70%' height={420}>
			<BarChart data={data} layout='horizontal' margin={{ top: 10, right: 20, left: 20, bottom: 10 }}>
				<CartesianGrid strokeDasharray='3 3' />
				<XAxis dataKey='carName' type='category' width={150} />
				<YAxis type='number' name='Top Speed' />
				<Tooltip content={<CustomTooltip />} />
				<Legend />
				<Bar dataKey='topSpeed' name='Top Speed' fill='#2563eb' />
			</BarChart>
		</ResponsiveContainer>
	);
}
