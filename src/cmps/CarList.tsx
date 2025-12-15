import type { Car } from '../../types/Car';
import { CarPreview } from './CarPreview';
import { Loader } from './Loader';

type CarListProps = {
	cars: Car[];
	onRemoveCar?: (id: string) => void;
	isLoading: boolean;
};

export const CarList = ({ cars, onRemoveCar, isLoading }: CarListProps) => {
	return (
		<section className='table-wrapper flex column gap-8'>
			<table className='table'>
				<thead>
					<tr>
						<th>Car Name</th>
						<th>Efficiency</th>
						<th>Fast Charge</th>
						<th>Price</th>
						<th>Range</th>
						<th>Top Speed</th>
						<th>Acceleration</th>
						{onRemoveCar && <th>Actions</th>}
					</tr>
				</thead>
				{isLoading ? (
					<div style={{ margin: 'auto', width: '2em' }}>
						<Loader />
					</div>
				) : !cars.length ? (
					<p className='no-items'>No items...</p>
				) : (
					<tbody>
						{cars.map((car: Car) => (
							<tr key={car._id}>
								<CarPreview car={car} onRemoveCar={onRemoveCar} key={car._id} />
							</tr>
						))}
					</tbody>
				)}
			</table>
		</section>
	);
};
