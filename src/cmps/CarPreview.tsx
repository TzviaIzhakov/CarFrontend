import type { Car } from '../../types/Car';
import { Link } from 'react-router-dom';

type CarPreviewProps = {
	car: Car;
	onRemoveCar?: (id: string) => void;
};
export const CarPreview = ({ car, onRemoveCar }: CarPreviewProps) => {
	return (
		<>
			<td>
				<Link to={`/car/${car._id}`} className='table-link'>
					{car.carName}
				</Link>
			</td>
			<td>{car.efficiency}</td>
			<td>{car.fastCharge || 0}</td>
			<td>{car.price || 0}</td>
			<td>{car.range}</td>
			<td>{car.topSpeed}</td>
			<td>{car.acceleration}</td>
			{onRemoveCar && (
				<td className='flex gap-4'>
					<button onClick={() => onRemoveCar?.(car._id)}>Delete</button>
					<Link to={`/car/add/${car._id}`} className='link'>
						Edit
					</Link>
				</td>
			)}
		</>
	);
};
