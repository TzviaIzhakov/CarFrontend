import { useEffect, useState } from 'react';
import { useCars } from '../customHooks/useCars';
import type { Car } from '../../types/Car';
import { CarList } from './CarList';
import { CarsSpeedEfficiencyChart } from './CarsChart';

export const CarStatistics = () => {
	const { getCarStatistics } = useCars();
	const [cars, setCars] = useState<Car[]>([]);

	useEffect(() => {
		const fetchStatistics = async () => {
			try {
				const carStat = await getCarStatistics();
				setCars(carStat);
			} catch (error: unknown) {
				console.log('Error fetching car statistics:', error);
			}
		};
		fetchStatistics();
	}, []);

	return (
		<section>
			{cars.length ? (
				<div className='flex column align-center justify-center gap-16'>
					<CarsSpeedEfficiencyChart /> <CarList cars={cars} isLoading={false} />
				</div>
			) : (
				<p>No car statistics available.</p>
			)}
		</section>
	);
};
