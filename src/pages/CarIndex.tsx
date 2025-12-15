import { NavLink } from 'react-router-dom';

import { CarList } from '../cmps/CarList.tsx';
import { useCars } from '../customHooks/useCars.ts';
import { CarFilter } from '../cmps/CarFilter.tsx';

export const CarIndex = () => {
	const { cars, onRemoveCar, isLoading, globalFilter, setFilterBy } = useCars();

	return (
		<section className='car-index'>
			<h3>Car App</h3>
			<div>
				<CarFilter globalFilter={globalFilter} setFilterBy={setFilterBy} />
				<NavLink to='/car/add' className='btn btn-primary btn-add-event'>
					Add Car
				</NavLink>
				<CarList cars={cars} onRemoveCar={onRemoveCar} isLoading={isLoading} />
			</div>
		</section>
	);
};
