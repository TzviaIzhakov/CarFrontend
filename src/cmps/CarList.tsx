import type { Car } from '../../types/Car';
import { CarPreview } from './CarPreview';

type CarListProps = {
	cars: Car[];
	onRemoveCar: (id: string) => void;
};

export const CarList = ({ cars, onRemoveCar }: CarListProps) => {
	return (
		<ul className='car-list flex wrap gap-8'>
			{cars.map((car: Car) => (
				<CarPreview car={car} onRemoveCar={onRemoveCar} key={car._id} />
			))}
		</ul>
	);
};
