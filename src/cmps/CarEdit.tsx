import { useCarForm } from '../customHooks/useCarForm';

export const CarEdit = () => {
	const { car, handleChange, handleSubmit } = useCarForm();

	return (
		<section className='car-edit'>
			<form className='car-edit__form' onSubmit={handleSubmit}>
				<div className='car-edit__field'>
					<label className='car-edit__label' htmlFor='carName'>
						Car name
					</label>
					<input
						id='carName'
						name='carName'
						type='text'
						className='car-edit__input'
						placeholder='Enter car name'
						onChange={handleChange}
						value={car.carName}
						required
					/>
				</div>

				<div className='car-edit__field'>
					<label className='car-edit__label' htmlFor='efficiency'>
						Efficiency
					</label>
					<input
						id='efficiency'
						name='efficiency'
						type='number'
						className='car-edit__input'
						placeholder='e.g. 172'
						onChange={handleChange}
						value={car.efficiency}
						required
					/>
				</div>

				<div className='car-edit__field'>
					<label className='car-edit__label' htmlFor='fastCharge'>
						Fast charge
					</label>
					<input
						id='fastCharge'
						name='fastCharge'
						type='number'
						className='car-edit__input'
						placeholder='e.g. 670 (optional)'
						onChange={handleChange}
						value={car.fastCharge ?? ''}
					/>
				</div>

				<div className='car-edit__field'>
					<label className='car-edit__label' htmlFor='price'>
						Price
					</label>
					<input
						id='price'
						name='price'
						type='number'
						className='car-edit__input'
						placeholder='e.g. 59017 (optional)'
						onChange={handleChange}
						value={car.price ?? ''}
					/>
				</div>

				<div className='car-edit__field'>
					<label className='car-edit__label' htmlFor='range'>
						Range
					</label>
					<input id='range' name='range' type='number' className='car-edit__input' placeholder='e.g. 435' onChange={handleChange} value={car.range} required />
				</div>

				<div className='car-edit__field'>
					<label className='car-edit__label' htmlFor='topSpeed'>
						Top speed
					</label>
					<input
						id='topSpeed'
						name='topSpeed'
						type='number'
						className='car-edit__input'
						placeholder='e.g. 217'
						onChange={handleChange}
						value={car.topSpeed}
						required
					/>
				</div>

				<div className='car-edit__field'>
					<label className='car-edit__label' htmlFor='acceleration'>
						Acceleration
					</label>
					<input
						id='acceleration'
						name='acceleration'
						type='number'
						step='0.1'
						className='car-edit__input'
						placeholder='e.g. 5.0'
						onChange={handleChange}
						value={car.acceleration}
						required
					/>
				</div>

				<div className='car-edit__actions'>
					<button type='submit' className='car-edit__submit'>
						Save Car
					</button>
				</div>
			</form>
		</section>
	);
};
