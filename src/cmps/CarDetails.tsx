import { useCarForm } from '../customHooks/useCarForm';

export const CarDetails = () => {
	const { car } = useCarForm();

	if (!car) return <section className='car-details'>Loading...</section>;

	return (
		<section className='car-details'>
			<h2 className='car-details-title'>{car.carName}</h2>

			<ul className='car-details-list'>
				<li>
					<span>Efficiency</span> <span>{car.efficiency}</span>
				</li>
				<li>
					<span>Fast charge</span> <span>{car.fastCharge ?? 0}</span>
				</li>
				<li>
					<span>Price</span> <span>{car.price ?? 0}</span>
				</li>
				<li>
					<span>Range</span> <span>{car.range}</span>
				</li>
				<li>
					<span>Top speed</span> <span>{car.topSpeed}</span>
				</li>
				<li>
					<span>Acceleration</span> <span>{car.acceleration}</span>
				</li>
			</ul>
		</section>
	);
};
