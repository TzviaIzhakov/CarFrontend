import type { Car } from '../../types/Car';
import { Link } from 'react-router-dom';

type CarPreviewProps = {
	car: Car;
	onRemoveCar: (id: string) => void;
};
export const CarPreview = ({ car, onRemoveCar }: CarPreviewProps) => {
	return (
		<li className='car-preview flex column justify-between' key={car._id}>
			<h4>{car.carName}</h4>
			<p>
				Acceleration <span>${car.acceleration}</span>
			</p>

			<div
				className='btns-container flex justify-between {
'
			>
				<button
					onClick={() => {
						onRemoveCar(car._id);
					}}
					className='btn-remove'
				>
					x
				</button>
				<Link to={`/car/add/${car._id}`} className='link'>
					Edit
				</Link>
			</div>
		</li>
	);
};
