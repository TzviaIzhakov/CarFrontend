import { NavLink } from 'react-router-dom';
// import { CarFilter } from '../cmps/CarFilter.tsx';
import { Loader } from '../cmps/Loader.tsx';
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
				{isLoading ? (
					<div style={{ margin: 'auto', width: '2em' }}>
						<Loader />
					</div>
				) : !cars.length ? (
					<p className='no-items'>No items...</p>
				) : (
					<CarList cars={cars} onRemoveCar={onRemoveCar} />
				)}
			</div>
			{/* <Table />
			<Form /> */}
		</section>
	);
};
